import Image from "next/image";
import meet from "@/assets/images/meeting.jpg";

export default function AuthImage() {
  return (
    <Image
      src={meet}
      alt="Illustration"
      width={450}
      height={450}
      priority
      className="h-full object-cover"
    />
  );
}
