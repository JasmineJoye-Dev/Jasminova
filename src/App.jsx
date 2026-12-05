import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import CarouselSection from './components/CarouselSection'
import Flowerrr from './components/Flowerrr'

function App() {
  ApiKey=import.meta.env.VITE_FLOWER_API;
  return (
<>
<Navbar title={
  <>
  <span className="jasmi">JASMI</span>
    <span className="nova">NOVA</span>
    </>
}/>
<CarouselSection/>
<Flowerrr ApiKey={this.ApiKey}/>
</>
  )
}

export default App
