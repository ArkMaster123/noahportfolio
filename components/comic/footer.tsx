import { email, linkedin } from "./site"

export default function Footer() {
  return (
    <footer className="foot">
      <nav aria-label="More about Noah">
        <a href="/about">About me</a>
        <a href="/speaking">Speaking</a>
        <a href="/work">Work and CV</a>
        <a href={`mailto:${email}`}>Work with me</a>
        <a href={linkedin}>LinkedIn</a>
      </nav>
    </footer>
  )
}
