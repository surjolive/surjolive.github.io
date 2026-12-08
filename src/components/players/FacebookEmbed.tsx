export default function FacebookEmbed({ url, title }: { url: string; title: string }) {
  return <iframe src={url} title={title} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
}
