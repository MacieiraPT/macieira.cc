<script lang="ts">
  import { onMount } from 'svelte';
  import { i18n } from '#lib/i18n/index.svelte.ts';
  import { workbench, type PixelMode } from '#lib/state/workbench.svelte.ts';
  import type { RetroAppleRenderer } from '#lib/webgl/retroAppleShader.ts';

  let webglReady = $state(false);
  let isDragging = $state(false);
  let reducedMotion = $state(false);

  let hostEl: HTMLDivElement | undefined = $state();
  let canvasEl: HTMLCanvasElement | undefined = $state();

  let setShaderMode: ((m: PixelMode) => void) | null = null;
  let setShaderPalette: ((pid: number) => void) | null = null;

  $effect(() => {
    const mode = workbench.mode;
    setShaderMode?.(mode);
  });

  $effect(() => {
    const pid = workbench.paletteIndex;
    setShaderPalette?.(pid);
  });

  onMount(() => {
    if (!canvasEl || !hostEl) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = mq.matches;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const glOpts: WebGLContextAttributes = {
          alpha: true,
          antialias: false,
          depth: false,
          premultipliedAlpha: true,
          powerPreference: 'default',
        };
        const gl =
          (canvasEl.getContext('webgl2', glOpts) as WebGLRenderingContext | null) ||
          canvasEl.getContext('webgl', glOpts);
        if (!gl || disposed) return;

        const { createRetroAppleRenderer } = await import('#lib/webgl/retroAppleShader.ts');
        if (disposed || !canvasEl || !hostEl) return;

        let renderer: RetroAppleRenderer | null = null;

        const initRenderer = () => {
          renderer?.dispose();
          renderer = createRetroAppleRenderer(gl, {
            mode: workbench.mode,
            paletteId: workbench.paletteIndex,
            snapEnabled: !reducedMotion,
          });
          syncCanvasSize();
        };

        const syncCanvasSize = () => {
          if (!hostEl || !renderer) return;
          const rect = hostEl.getBoundingClientRect();
          const cssSide = Math.max(200, Math.round(Math.min(rect.width, rect.height || rect.width)));
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          renderer.resize(Math.round(cssSide * dpr));
        };

        let rotX = 0.18;
        let rotY = -0.45;
        const rotZ = -0.06;
        let bobY = -0.04;
        let velX = 0;
        let velY = 0;
        let lastX = 0;
        let lastY = 0;
        let lastMoveTs = 0;
        let activePointerId: number | null = null;
        let activePointerType = 'mouse';
        let inViewport = true;
        let rafId = 0;
        let lastTs = performance.now();

        const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

        const renderFrame = () => {
          if (!renderer || gl.isContextLost()) return;
          renderer.render(rotX, rotY, rotZ, bobY);
        };

        initRenderer();

        setShaderMode = (nextMode: PixelMode) => {
          renderer?.setMode(nextMode);
          renderFrame();
        };

        setShaderPalette = (pid: number) => {
          renderer?.setPalette(pid);
          renderFrame();
        };

        const tick = (ts: number) => {
          rafId = 0;
          if (disposed || !inViewport || document.hidden || gl.isContextLost()) return;

          const dt = Math.min(Math.max((ts - lastTs) / 1000, 0.001), 0.05);
          lastTs = ts;

          if (!isDragging) {
            const step60 = dt * 60;
            rotY += velY * step60;
            rotX = clamp(rotX + velX * step60, -0.58, 0.68);
            velY *= Math.pow(0.92, step60);
            velX *= Math.pow(0.9, step60);

            if (!reducedMotion) {
              rotY += dt * 0.42;
              bobY = -0.04 + Math.sin(ts * 0.0016) * 0.04;
            }
          }

          renderFrame();

          const moving =
            !reducedMotion || Math.abs(velX) > 0.0004 || Math.abs(velY) > 0.0004 || isDragging;
          if (moving) {
            rafId = requestAnimationFrame(tick);
          }
        };

        const kickLoop = () => {
          if (!rafId && !disposed && inViewport && !document.hidden && !gl.isContextLost()) {
            lastTs = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        };

        const applyImpulse = () => {
          if (reducedMotion) {
            rotY += 0.65;
            rotX = 0.18;
            renderFrame();
            return;
          }
          velY = 0.24;
          velX = (Math.random() - 0.5) * 0.04;
          kickLoop();
        };

        const onPointerDown = (e: PointerEvent) => {
          if (e.button !== 0 && e.pointerType === 'mouse') return;
          activePointerId = e.pointerId;
          activePointerType = e.pointerType;
          isDragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
          velX = 0;
          velY = 0;
          canvasEl?.setPointerCapture(e.pointerId);
          kickLoop();
        };

        const onPointerMove = (e: PointerEvent) => {
          if (!isDragging || e.pointerId !== activePointerId) return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          lastMoveTs = e.timeStamp;

          const sens = 0.011;
          rotY += dx * sens;
          velY = dx * sens * 0.65;

          // Keep touch interactions horizontal-only so vertical page scroll stays native
          if (activePointerType !== 'touch') {
            rotX = clamp(rotX + dy * sens, -0.58, 0.68);
            velX = dy * sens * 0.45;
          }

          if (reducedMotion) renderFrame();
        };

        const endDrag = (e: PointerEvent) => {
          if (e.pointerId !== activePointerId) return;
          // Only a flick carries momentum: not a held-still release, and never with reduced motion
          if (reducedMotion || e.timeStamp - lastMoveTs > 80) {
            velX = 0;
            velY = 0;
          }
          isDragging = false;
          activePointerId = null;
        };

        const cancelDrag = (e: PointerEvent) => {
          if (e.pointerId !== activePointerId) return;
          velX = 0;
          velY = 0;
          isDragging = false;
          activePointerId = null;
        };

        const onContextLost = (e: Event) => {
          e.preventDefault();
          webglReady = false;
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        };

        const onContextRestored = () => {
          try {
            initRenderer();
            renderFrame();
            webglReady = true;
            kickLoop();
          } catch {
            webglReady = false;
          }
        };

        const onMotionChange = (ev: MediaQueryListEvent) => {
          reducedMotion = ev.matches;
          renderer?.setSnapEnabled(!reducedMotion);
          if (!reducedMotion) kickLoop();
          else renderFrame();
        };

        const onVisibility = () => {
          if (!document.hidden) kickLoop();
        };

        const ro = new ResizeObserver(() => {
          syncCanvasSize();
          renderFrame();
        });
        ro.observe(hostEl);

        const io = new IntersectionObserver(
          (entries) => {
            inViewport = entries[0]?.isIntersecting ?? true;
            if (inViewport) kickLoop();
          },
          { threshold: 0.05 }
        );
        io.observe(hostEl);

        canvasEl.addEventListener('pointerdown', onPointerDown);
        canvasEl.addEventListener('pointermove', onPointerMove);
        canvasEl.addEventListener('pointerup', endDrag);
        canvasEl.addEventListener('pointercancel', cancelDrag);
        canvasEl.addEventListener('dblclick', applyImpulse);
        canvasEl.addEventListener('webglcontextlost', onContextLost);
        canvasEl.addEventListener('webglcontextrestored', onContextRestored);
        mq.addEventListener('change', onMotionChange);
        document.addEventListener('visibilitychange', onVisibility);

        renderFrame();
        webglReady = true;
        kickLoop();

        cleanup = () => {
          setShaderMode = null;
          setShaderPalette = null;
          if (rafId) cancelAnimationFrame(rafId);
          ro.disconnect();
          io.disconnect();
          canvasEl?.removeEventListener('pointerdown', onPointerDown);
          canvasEl?.removeEventListener('pointermove', onPointerMove);
          canvasEl?.removeEventListener('pointerup', endDrag);
          canvasEl?.removeEventListener('pointercancel', cancelDrag);
          canvasEl?.removeEventListener('dblclick', applyImpulse);
          canvasEl?.removeEventListener('webglcontextlost', onContextLost);
          canvasEl?.removeEventListener('webglcontextrestored', onContextRestored);
          mq.removeEventListener('change', onMotionChange);
          document.removeEventListener('visibilitychange', onVisibility);
          renderer?.dispose();
          renderer = null;
        };
      } catch {
        // Keep inline 16-bit pixel SVG fallback cleanly active
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  });
</script>

<div class="apple-stage">
  <div class="apple-stage__viewport" bind:this={hostEl}>
    <div class="apple-stage__spotlight" aria-hidden="true"></div>

    <!-- Crisp 16-bit Pixel SVG Apple Fallback (instant first paint + no-JS / no-WebGL) -->
    <svg
      class="apple-stage__fallback"
      class:is-hidden={webglReady}
      viewBox="0 0 24 24"
      shape-rendering="crispEdges"
      role="img"
      aria-label={i18n.t.hero.shaderCanvasAria}
    >
      <rect x="11" y="3" width="2" height="2" fill="var(--bark)" />
      <rect x="12" y="2" width="2" height="1" fill="var(--bark)" />
      <rect x="11" y="5" width="2" height="2" fill="var(--bark)" />

      <rect x="13" y="4" width="3" height="1" fill="var(--leaf-mid)" />
      <rect x="14" y="3" width="3" height="2" fill="var(--leaf-mid)" />
      <rect x="16" y="4" width="2" height="1" fill="var(--leaf-mid)" />

      <rect x="7" y="6" width="4" height="1" fill="var(--apple-deep)" />
      <rect x="13" y="6" width="4" height="1" fill="var(--apple)" />

      <rect x="6" y="7" width="6" height="1" fill="var(--apple)" />
      <rect x="12" y="7" width="6" height="1" fill="var(--apple-hi)" />

      <rect x="5" y="8" width="2" height="1" fill="var(--apple-deep)" />
      <rect x="7" y="8" width="6" height="1" fill="var(--apple)" />
      <rect x="13" y="8" width="1" height="1" fill="var(--apple-hi)" />
      <rect x="14" y="8" width="3" height="1" fill="var(--apple)" />
      <rect x="17" y="8" width="2" height="1" fill="var(--apple-deep)" />

      <rect x="4" y="9" width="2" height="7" fill="var(--apple-deep)" />
      <rect x="6" y="9" width="10" height="6" fill="var(--apple)" />
      <rect x="16" y="9" width="2" height="7" fill="var(--apple-deep)" />
      <rect x="18" y="9" width="2" height="6" fill="var(--apple-deep)" />

      <rect x="13" y="9" width="2" height="2" fill="var(--apple-hi)" />
      <rect x="12" y="10" width="1" height="1" fill="var(--apple-hi)" />
      <rect x="6" y="12" width="1" height="1" fill="var(--apple-deep)" />
      <rect x="8" y="14" width="1" height="1" fill="var(--apple-deep)" />
      <rect x="6" y="14" width="1" height="1" fill="var(--apple-deep)" />
      <rect x="15" y="14" width="1" height="1" fill="var(--apple-deep)" />

      <rect x="5" y="15" width="3" height="3" fill="var(--apple-deep)" />
      <rect x="8" y="15" width="8" height="3" fill="var(--apple-deep)" />
      <rect x="16" y="15" width="3" height="3" fill="var(--apple-deep)" />

      <rect x="6" y="18" width="5" height="2" fill="var(--apple-deep)" />
      <rect x="11" y="18" width="2" height="1" fill="var(--apple-deep)" />
      <rect x="13" y="18" width="5" height="2" fill="var(--apple-deep)" />

      <rect x="7" y="20" width="3" height="1" fill="var(--apple-deep)" />
      <rect x="14" y="20" width="3" height="1" fill="var(--apple-deep)" />
    </svg>

    <canvas
      bind:this={canvasEl}
      class="apple-stage__canvas"
      class:is-live={webglReady}
      class:is-dragging={isDragging}
      aria-label={i18n.t.hero.shaderCanvasAria}
    ></canvas>
  </div>

  {#if webglReady}
    <div class="mode-toggle" role="group" aria-label={i18n.t.hero.shaderModeGroupAria}>
      <button
        type="button"
        class="mode-toggle__btn mono"
        class:is-active={workbench.mode === '16bit'}
        aria-pressed={workbench.mode === '16bit'}
        onclick={() => workbench.setMode('16bit')}
      >
        {i18n.t.hero.shaderMode16}
      </button>
      <button
        type="button"
        class="mode-toggle__btn mono"
        class:is-active={workbench.mode === '8bit'}
        aria-pressed={workbench.mode === '8bit'}
        onclick={() => workbench.setMode('8bit')}
      >
        {i18n.t.hero.shaderMode8}
      </button>
    </div>
  {/if}
</div>

<style>
  .apple-stage {
    position: relative;
    width: 100%;
    display: grid;
    justify-items: center;
    gap: 0.75rem;
  }

  .apple-stage__viewport {
    position: relative;
    width: min(100%, clamp(300px, 50svh, 460px));
    aspect-ratio: 1 / 1;
    display: grid;
    place-items: center;
    overflow: hidden;
  }

  .apple-stage__spotlight {
    position: absolute;
    inset: 12%;
    border-radius: 50%;
    pointer-events: none;
    background: radial-gradient(
      circle,
      color-mix(in oklab, var(--apple-deep) 24%, transparent) 0%,
      color-mix(in oklab, var(--acid) 7%, transparent) 48%,
      transparent 72%
    );
  }

  @media (prefers-color-scheme: light) {
    :global(html:not([data-theme='dark'])) .apple-stage__spotlight {
      background: radial-gradient(
        circle,
        rgb(16 16 20 / 0.06) 0%,
        rgb(16 16 20 / 0.02) 48%,
        transparent 72%
      );
    }
  }

  :global(html[data-theme='light']) .apple-stage__spotlight {
    background: radial-gradient(
      circle,
      rgb(16 16 20 / 0.06) 0%,
      rgb(16 16 20 / 0.02) 48%,
      transparent 72%
    );
  }

  .apple-stage__fallback {
    position: relative;
    z-index: 1;
    width: 78%;
    height: 78%;
    transition: opacity 0.25s var(--ease-out);
  }

  .apple-stage__fallback.is-hidden {
    opacity: 0;
    pointer-events: none;
  }

  .apple-stage__canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    opacity: 0;
    cursor: grab;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
    image-rendering: pixelated;
    image-rendering: crisp-edges;
    transition: opacity 0.25s var(--ease-out);
  }

  .apple-stage__canvas.is-live {
    opacity: 1;
  }

  .apple-stage__canvas.is-dragging {
    cursor: grabbing;
  }

  .mode-toggle {
    display: inline-flex;
    padding: 2px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: var(--bg-raise);
    transition: border-color 0.2s var(--ease-out);
  }

  .apple-stage:hover .mode-toggle,
  .mode-toggle:focus-within {
    border-color: var(--line-strong);
  }

  .mode-toggle__btn {
    min-height: 28px;
    padding: 0.2rem 0.62rem;
    border-radius: 999px;
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-dim);
    cursor: pointer;
    transition: background-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
  }

  .mode-toggle__btn:hover {
    color: var(--ink);
  }

  .mode-toggle__btn.is-active {
    background: var(--ink);
    color: var(--bg);
    font-weight: 600;
  }

  @media (pointer: coarse) {
    .mode-toggle__btn {
      min-height: 36px;
      padding-inline: 0.8rem;
    }
  }
</style>
