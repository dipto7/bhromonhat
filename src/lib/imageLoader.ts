// Used only for the static GitHub Pages build: serves files from public/ under the repo sub-path.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${src.startsWith("/") ? base + src : src}?w=${width}`;
}
