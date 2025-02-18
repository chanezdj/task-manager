import Image from 'next/image'

export default function DjezzyLogo() {
  return (
    <Image 
    src='/logo.png'
    alt="djezzy Logo"
    width={80}
    height={80}
    className="absolute top-0 left-0 "/>
    
  )
}