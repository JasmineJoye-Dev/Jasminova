import React from 'react'

export default function CarouselSection() {
  return (
    <>
   <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active mt-5">
      <img src="img1.png" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item mt-5">
      <img src="img2.png" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item mt-5">
      <img src="img3.png" className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev carousel-dark" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <i class="bi bi-arrow-left-short fs-1"></i>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next carousel-dark" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
  <i class="bi bi-arrow-right-short fs-1"></i>
    <span className="visually-hidden">Next</span>
  </button>
</div>
</>
  )
}
