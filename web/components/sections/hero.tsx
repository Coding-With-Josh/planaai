import React from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'

export const Hero = () => {
    return (
        <div className='flex flex-col gap-15 mt-40 px-12'>
            <div className='flex items-center justify-between'>
                <h1 className='text-6xl font-semibold tracking-tighter'>The <span className='font-serif font-medium italic'>Private</span> <br /> AI Engine for Your Day</h1>
                <div className='flex flex-col items-end justify-center gap-4'>
                    <h1 className='text-md font-medium opacity-90 tracking-tight text-right leading-5'>Plana AI is a productivity assistand for students, creatives<br /> and users that help plan, track and reflect on daily life.</h1>
                    <Button>Start Planning Now!</Button>
                </div>
            </div>
            {/* <div className='w-full h-140 bg-linear-to-b from-black via-[#053732] to-[#00FFE5] rounded-[1.3rem] border-2 border-muted'></div> */}
            <Image src="/show2.svg" alt="Hero" className='w-full h-140' width={10000} height={1000} />
        </div>
    )
}
