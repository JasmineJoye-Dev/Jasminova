import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import CarouselSection from './components/CarouselSection'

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
</>
  )
}

export default App
