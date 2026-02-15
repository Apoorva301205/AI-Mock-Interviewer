"use client"
import { UserButton } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'
import { useEffect } from 'react'

function Header() {
  const path=usePathname();
  useEffect( ()=>{
    console.log(path)
  },[])

  return (
    <div className='flex p-2 items-center justify-between bg-white shadow-md'>
      <div className='h-full flex items-center gap-1'>
        <Image src={'/asserts/LOGOm-removebg-preview.png'} width={40} height={40} alt='logo' className='h-full w-auto'/>
        <span className="text-xl font-semibold text-black">Alumni-2-Undergrad</span>
        </div>
     <ul className='flex gap-7 font-semibold h-full mr-36'>
      <Link href="/dashboard">
      <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer
        ${path=='/dashboard'&&'text-primary font-bold'}
        `}>Dashboard</li>
        </Link>
      <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer
        ${path=='/dashboard/questions'&&'text-primary font-bold'}
        `}>Questions</li>
      <Link href="/dashboard/Upgrade"><li className={`hover:text-primary hover:font-bold transition-all cursor-pointer
        ${path=='/dashboard/Upgrade'&&'text-primary font-bold'}
        `}>Upgrade</li>
        </Link>
      <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer
        ${path=='/dashboard/how'&&'text-primary font-bold'}
        `}>How it Works</li>
     </ul>

     <UserButton/>

    </div>
  )
}

export default Header





