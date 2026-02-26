import React from 'react'
import Hero from '../../components/Student/Hero'
import Companies from '../../components/Student/Companies'
import CoursesSection from '../../components/Student/CoursesSection'
import TestimonialsSection from '../../components/Student/TestimonialsSection'

export default function Home() {
  return (
    <div className='flex flex-col items-center space-y-7 text-center'>
  <Hero/>
  <Companies/>
  <CoursesSection/>
  <TestimonialsSection/>
    </div>
  )
}
