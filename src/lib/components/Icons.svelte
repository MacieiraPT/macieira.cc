<script lang="ts">
  export type IconName =
    | 'pixel-apple'
    | 'github'
    | 'mail'
    | 'arrow-up-right'
    | 'arrow-left'
    | 'copy'
    | 'check'
    | 'file-text'
    | 'printer'
    | 'menu'
    | 'close'
    | 'sun'
    | 'moon'
    | 'download';

  interface Props {
    name: IconName;
    class?: string;
    size?: number;
  }

  let { name, class: className = 'icon', size }: Props = $props();
</script>

{#if name === 'pixel-apple'}
  <svg
    class={className}
    width={size ?? 24}
    height={size ?? 24}
    viewBox="0 0 16 16"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="7" y="1" width="2" height="2" fill="var(--bark)" />
    <rect x="9" y="2" width="3" height="2" fill="var(--leaf-mid)" />
    <rect x="10" y="1" width="2" height="1" fill="var(--leaf-mid)" />
    <rect x="4" y="4" width="3" height="1" fill="var(--apple)" />
    <rect x="9" y="4" width="3" height="1" fill="var(--apple)" />
    <rect x="3" y="5" width="10" height="6" fill="var(--apple)" />
    <rect x="10" y="6" width="2" height="2" fill="var(--apple-hi)" />
    <rect x="3" y="9" width="2" height="3" fill="var(--apple-deep)" />
    <rect x="4" y="11" width="8" height="2" fill="var(--apple-deep)" />
    <rect x="5" y="13" width="2" height="1" fill="var(--apple-deep)" />
    <rect x="9" y="13" width="2" height="1" fill="var(--apple-deep)" />
  </svg>
{:else if name === 'github'}
  <svg
    class={className}
    width={size ?? 16}
    height={size ?? 16}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    />
  </svg>
{:else if name === 'mail'}
  <svg
    class={className}
    width={size ?? 16}
    height={size ?? 16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="2.5" y="4.75" width="19" height="14.5" rx="2.5" />
    <path d="m3.2 7.4 7.95 5.3a1.5 1.5 0 0 0 1.7 0l7.95-5.3" />
  </svg>
{:else if name === 'arrow-up-right'}
  <svg
    class={className}
    width={size ?? 14}
    height={size ?? 14}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
{:else if name === 'arrow-left'}
  <svg
    class={className}
    width={size ?? 14}
    height={size ?? 14}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
{:else if name === 'copy'}
  <svg
    class={className}
    width={size ?? 14}
    height={size ?? 14}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
{:else if name === 'check'}
  <svg
    class={className}
    width={size ?? 14}
    height={size ?? 14}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m4 12.5 5.5 5.5L20 6.5" />
  </svg>
{:else if name === 'file-text'}
  <svg
    class={className}
    width={size ?? 16}
    height={size ?? 16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
  </svg>
{:else if name === 'printer'}
  <svg
    class={className}
    width={size ?? 16}
    height={size ?? 16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9V2h12v7" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" rx="1" />
  </svg>
{:else if name === 'menu'}
  <svg
    class={className}
    width={size ?? 18}
    height={size ?? 18}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
{:else if name === 'close'}
  <svg
    class={className}
    width={size ?? 18}
    height={size ?? 18}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
{:else if name === 'sun'}
  <svg
    class={className}
    width={size ?? 16}
    height={size ?? 16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
{:else if name === 'moon'}
  <svg
    class={className}
    width={size ?? 16}
    height={size ?? 16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
{:else if name === 'download'}
  <svg
    class={className}
    width={size ?? 16}
    height={size ?? 16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
{/if}
