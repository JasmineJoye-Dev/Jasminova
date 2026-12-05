import React, { Component } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import CarouselSection from './components/CarouselSection'
import Flowerrr from './components/Flowerrr'

export default class App extends Component {
  ApiKey=import.meta.env.VITE_FLOWER_API;
  render() {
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
}
