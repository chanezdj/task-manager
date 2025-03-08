import Image from "next/image";
import meet from "@/assets/images/meeting.jpg";

export default function AuthImage() {
  return (
    <div className="w-[400px] h-[400px] rounded-full bg-white overflow-hidden border-8 border-red-600 flex items-center justify-center">
      <Image
        src={meet}
        alt="Illustration"
        width={250}
        height={250}
        priority
        className="w-full h-full object-cover"
      />
    </div>
  );
}
