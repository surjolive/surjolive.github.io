export default function YouTubeEmbed({ url, title }: { url: string; title: string }) {
  return <iframe src={url} title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
}
