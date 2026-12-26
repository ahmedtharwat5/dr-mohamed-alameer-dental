import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import WhyUs from './components/WhyUs.jsx'
import BeforeAfter from './components/BeforeAfter.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import BookingForm from './components/BookingForm.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'

export default function App() {
  const [selectedService, setSelectedService] = useState('')

  function handleSelectService(service) {
    setSelectedService(service)
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div dir="rtl" className="min-h-screen bg-white dark:bg-[#0b1728]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <WhyUs />
        <BeforeAfter />
        <Testimonials />
        <FAQ />
        <BookingForm selectedService={selectedService} />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
