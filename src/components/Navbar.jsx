import React from 'react'
import "./styles/Nav.css"
import { Link } from "react-router-dom";
const Navbar = () => {
  return   (
<nav className='navbar'>

<div className='logo'>
JaideepFit <span>ELite</span>

</div>
<ul className='nav-links'>
    
    
    <a href="#hero">

<li>Home</li>

    </a>
    <a href="#programs">

          <li>Programs</li>
    </a>
<a href="#trainer">
    <li>Trainers</li>

</a>
<a href="#contact">
   <li>Contact</li>
</a>
   
</ul>
<a href="#contact">

  <button className='join-btn'>
  Join Now</button>
</a>


</nav>

  )
  
}

export default Navbar;