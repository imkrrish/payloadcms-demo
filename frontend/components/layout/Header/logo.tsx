import Image from "next/image";
import Link from "next/link";

export const Logo = () => (
  <Link href="/homepage">
    <Image
      src={"/restroworks-logo.webp"}
      alt="Logo"
      width={120}
      height={40}
      className="object-contain"
    />
  </Link>
);
