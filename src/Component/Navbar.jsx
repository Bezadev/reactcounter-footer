import React from 'react'
import './Navbar.css'
import logo from "../assets/BackgroundEraser_20251124_104934773.png"

function Navbar() {
  return (
    <div className='navb'>

      
        <img src={logo} alt="" />
      <ul>
        <li><a href="">About</a></li>
        <li><a href="">Downloads</a></li>
        <li><a href="">Categories</a></li>
      </ul>

      <button className='sub'>Subscribe</button>
    </div>
  )
}

export default Navbar
