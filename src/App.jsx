import React from 'react'
import './App.css'
import Navbar from './Component/Navbar'
import Hero from './Component/Hero'
import Counter from './Component/Counter'
import Footer from './Component/Footer'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Counter/>
      <Footer/>
    </div>
  )
}

export default App
