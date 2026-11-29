import { Link } from "next-transition-router";

export default function Nav() {
  return (
    <nav>
      <Link href="/">Homebase</Link>
      <Link href="/gateway">Gateway</Link>
      <Link href="/station">Station</Link>
      <Link href="/colony">Colony</Link>
    </nav>
  );
}
