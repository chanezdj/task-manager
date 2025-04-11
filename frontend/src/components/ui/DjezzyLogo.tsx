import Image from "next/image";
import djezzy from "@/assets/images/logo.png";

export default function DjezzyLogo() {
  return (
    <Image
      src={djezzy}
      alt="djezzy Logo"
      width={100}
      height={100}
      className="absolute  left-0 top-0 left-0 w-50 h-50"
      priority
    />
  );
}
