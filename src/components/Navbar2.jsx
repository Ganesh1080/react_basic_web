import React from 'react'

const Navbar2 = () => {
  return (
    <div>

<ul className='departments_navbar'>
    <li>
            <select name="shop by departments" id="departments">
            <option value="shop by departments">shop by departments</option>
            <option value="women">women</option>
            <option value="men">men</option>
            <option value="kids">kids</option>
            <option value="Brand">Brand</option>
            <option value="sale">sale</option>
        </select>
    </li>
    <li><a href="#">Women</a></li>
    <li><a href="#">Men</a></li>
    <li><a href="#">Kids</a></li>
    <li><a href="#">Brand</a></li>
    <li><a href="#">Sale</a></li>
</ul>
        </div>
  )
}

export default Navbar2