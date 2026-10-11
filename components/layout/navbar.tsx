import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-heading text-lg font-semibold tracking-tight"
        >
          Parth Singh
        </Link>
        <Link
          href="https://docs.google.com/document/d/1-CL4Gj35JTPvH8PfaEhu8iixBXjXB2fx/edit?usp=sharing&ouid=101979117440329129602&rtpof=true&sd=true"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Resume
        </Link>
      </div>
    </header>
  );
}
