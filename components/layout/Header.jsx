import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Header() {
  return (
    <header className="site-header">
      <Container className="flex h-16 items-center md:h-20">
        <Link href="/" aria-label="Medbillz home">
          <Image
            src="/images/medbillz-logo.png"
            alt="Medbillz"
            width={952}
            height={392}
            loading="eager"
            className="h-10 w-auto md:h-12"
          />
        </Link>
      </Container>
    </header>
  );
}
