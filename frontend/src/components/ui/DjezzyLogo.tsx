import Image from 'next/image'
import djezzy from '@/assets/images/logo.png'

export default function DjezzyLogo() {
  return (
    <Image 
    src={djezzy}
    alt="djezzy Logo"
    width={80}
    height={80}
    className="absolute top-0 left-0"
    priority/>
    
  )
}
