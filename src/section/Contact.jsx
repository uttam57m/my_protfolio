import { section } from 'framer-motion/client'
import React from 'react'
import ParticleBackground from '../componants/ParticalBackground'

const Contact = () => {
  return (
    <section id="contact" className='w-full min-h-screen bg-black overflow-hidden text-white py-20 px-6 md:px-20 flex flex-col
    md:flex-row items-center gap-10' >
      <ParticleBackground/>

    </section>
  )
}

export default Contact