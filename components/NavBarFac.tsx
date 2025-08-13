import Link from 'next/link'
import React from 'react'

export default function NavBarFac() {
  return (
    <nav>
          <div className='flex justify-center gap-4 bg-gray-500 py-5'>
      <Link href = "/faculity/artandsc" >ARTANDSCIENCE</Link>
      <Link href = "/faculity/business">BUSINESS</Link>
      <Link href = "/faculity/engineer">ENGINEER</Link>
      <Link href = "/faculity/law">Law</Link>
    </div>
    </nav>
  )
}
