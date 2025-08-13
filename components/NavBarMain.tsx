import Link from 'next/link'

export default function NavBarMain() {
  return (
    <nav>
    <div className='flex justify-center gap-4 bg-gray-500 py-5'>
      <Link href = "/" >Home</Link>
      <Link href = "/about">ABOUT</Link>
      <Link href = "/contact">CONTACT</Link>
      <Link href = "/faculity/artandsc">ArtsANDSci</Link>
    </div>
    </nav>
  )
}
