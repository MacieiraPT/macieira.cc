import { error } from '@sveltejs/kit';
import { getNoteBySlug, NOTES } from '#lib/data/writing.ts';

export function entries() {
  return NOTES.flatMap((n) => [{ slug: n.slug }, { lang: 'pt', slug: n.slug }]);
}

export function load({ params }: { params: { slug: string } }) {
  const note = getNoteBySlug(params.slug);
  if (!note) {
    error(404, 'Engineering note not found');
  }
  return { note };
}
