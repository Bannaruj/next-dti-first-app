import NavBarFac from '@/components/NavBarFac';
import React, { Children } from 'react'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavBarFac/>
      <h1 className='text-2xl text-center text-red-600'>
        Faculty
      </h1>
      {children}
    </div>
  )
}
