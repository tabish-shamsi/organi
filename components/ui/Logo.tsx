import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Go to home page">
      <Image
        src="/image/logo.png"
        height={50}
        width={119}
        alt="Logo"
      />
    </Link>
  );
}
