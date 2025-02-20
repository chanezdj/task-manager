import Image from "next/image";

export default function AuthImage() {
    return (
       
            <Image src="/meeting.jpg" alt="Illustration" width={450} height={450} priority className="h-full object-cover" />
     
    );
}
