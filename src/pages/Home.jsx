import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import PracticeAreas from '@/components/sections/PracticeAreas'
import Stats from '@/components/sections/Stats'
import SuccessStories from '@/components/sections/SuccessStories'
import Testimonials from '@/components/sections/Testimonials'
import Blog from '@/components/sections/Blog'
import FAQ from '@/components/sections/FAQ'
import BookingForm from '@/components/sections/BookingForm'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PracticeAreas />
      <Stats />
      <SuccessStories />
      <Testimonials />
      <Blog />
      <FAQ />
      <BookingForm />
      <Contact />
    </>
  )
}
