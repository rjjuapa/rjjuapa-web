import { getCollection } from 'astro:content';

// Devuelve los posts publicados (sin borradores), del más nuevo al más antiguo
export async function postsPublicados() {
  const todos = await getCollection('posts', ({ data }) => !data.borrador);
  return todos.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}
