import React from 'react'
export default function Navbar(props) {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">{props.title}</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvas" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="offcanvas offcanvas-start " tabIndex="-1" id="offcanvas" aria-labelledby="offcanvasLabel">
          <div className="offcanvas-header">
            {/* <h5 className="offcanvas-title" id="offcanvasLabel">MENU</h5> */}
            <button type="button" className=" btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div className="offcanvas-body  d-flex align-items-center">
            <ul className="navbar-nav mb-lg-0">
              <li className="nav-item px-3">
                <a className="nav-link " href="#">HOME</a>
              </li>
              <li className="nav-item px-3">
                <a className="nav-link " href="#">PAGES</a>
              </li>
              <li className="nav-item px-3">
                <a className="nav-link " href="#">SHOP</a>
              </li>

              <li className="nav-item px-3">
                <a className="nav-link " href="#">PORTFOLIO</a>
              </li>
              <li className="nav-item px-3">
                <a className="nav-link " href="#">BLOG</a>
              </li>
              <li className="nav-item px-3">
                <a className="nav-link " href="#">ELEMENTS</a>
              </li>
            </ul>
            <div className="d-none d-lg-flex gap-3 ">
             <svg className="search-bar" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M19.6,21l-6.3-6.3q-0.75,0.6-1.72,0.95T9.5,16q-2.72,0-4.61-1.89Q3,12.23 3,9.5Q3,6.77 4.89,4.89T9.5,3t4.61,1.89T16,9.5q0,1.1-0.35,2.07T14.7,13.3L21,19.6L19.6,21ZM9.5,14q1.88,0 3.19-1.31T14,9.5T12.69,6.31T9.5,5T6.31,6.31T5,9.5t1.31,3.19T9.5,14Z" /></svg>
             <svg className="product-bag" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1f1f1f"><path d="M6,22q-0.82,0-1.41-0.59T4,20V8Q4,7.18 4.59,6.59T6,6H8Q8,4.35 9.18,3.17T12,2t2.83,1.17T16,6h2q0.82,0 1.41,0.59Q20,7.18 20,8V20q0,0.82-0.59,1.41T18,22H6Zm0-2H18V8H16v2q0,0.42-0.29,0.71T15,11t-0.71-0.29Q14,10.43 14,10V8H10v2q0,0.42-0.29,0.71T9,11q-0.42,0-0.71-0.29Q8,10.43 8,10V8H6V20ZM10,6h4q0-0.82-0.59-1.41T12,4T10.59,4.59Q10,5.18 10,6ZM6,20V8V20Z"/></svg>
             <span className="cart-list">CART ( )</span>
             </div>
          </div>
         


          {/* <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form> */}
        </div>
      </div>
    </nav>


  )
}
