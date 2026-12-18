// Static exports cannot optimize images, and next/image does not prefix basePath for custom loaders.
export default function staticImageLoader({ src }: { src: string }): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
