export function imageUrl(src: string) {
  return src.startsWith('/images/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;
}
