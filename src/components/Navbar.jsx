import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav >
            <ul className='Top_nav'>
            <li className='logo_head'>Food <span className='span1'>Mart</span> <br /><span className='span2'>Grocery Store</span></li>
            <li><input type="text" placeholder='All categories'  /></li>
            <li><input type="text" placeholder='Search' /></li>
            <li><p>For support <span> 91+ 7467368364</span></p></li>
            <li><a href=""><i class="bi bi-person-circle fs-3"></i></a></li>
            <li><a href=""><i class="bi bi-cart fs-3"></i>Your Cart</a></li>
            </ul>
            
        </nav>

    </div>
  )
}

export default Navbar
