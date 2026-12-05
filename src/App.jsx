import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import CarouselSection from './components/CarouselSection'
import Flower from './components/Flower'

function App() {
  return (
<>
<Navbar title={
  <>
  <span className="jasmi">JASMI</span>
    <span className="nova">NOVA</span>
    </>
}/>
<CarouselSection/>
<Flower/>
</>
  )
}

export default App
