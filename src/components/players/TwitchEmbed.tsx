export default function TwitchEmbed({ url, title }: { url: string; title: string }) {
  return <iframe src={`${url}&parent=surjolive.github.io`} title={title} loading="lazy" allowFullScreen />
}
