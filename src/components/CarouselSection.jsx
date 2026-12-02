import React from 'react'

export default function CarouselSection() {
  return (
    <>
      <div id="carouselExample" className="carousel slide d-flex align-item-center justify-content-center"  data-bs-ride="carousel" data-bs-interval="3000" >
        <div className="carousel-indicators d-lg-none ">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-parabody">
          <h1 className='carousel-text'>Send <span className="carousel-flower">flowers</span> like you mean it .</h1>
          <p className="carousel-paragraph">Where flowers are our inspiration to create lasting memories. whatever the occasion, our flowers will make it special cursus a sit amet mauris.</p>
       
        </div>
        <div className="carousel-inner">
          <div className="carousel-item mt-5 active">
            <img src="img1.png" className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item mt-5">
            <img src="img2.png" className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item mt-5">
            <img src="img3.png" className="d-block w-100" alt="..." />
          </div>
        </div>


        <button className="carousel-control-prev carousel-dark" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <i className="bi bi-arrow-left fs-3"></i>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next carousel-dark" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <i className="bi bi-arrow-right fs-3"></i>
          <span className="visually-hidden">Next</span>
        </button>

      </div>

    </>
  )
}
