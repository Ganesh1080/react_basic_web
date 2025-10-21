import React from 'react'

const Category = () => {
  return (
    <div className='category_body'>
       <div className="category_left_navbar">
         <h1>Category</h1>
          <h3>View all Categories <i class="fas fa-arrow-right"></i> &nbsp;&nbsp;&nbsp;
<button class="nav-btn">
  <i class="fa-solid fa-less-than"></i>
</button>
&nbsp;
<button class="nav-btn">
 <i class="fa-solid fa-greater-than"></i>
</button>

          
          </h3>
       </div>
        <div className="category_cards">
            <div className='card'><i class="fa-solid fa-lemon fa-2x"></i> <br />Fruits & veges</div>
            <div className='card'><i class="fa-solid fa-carrot fa-2x"></i><br />Breads& Sweets</div>
            <div className='card'><i class="fa-solid fa-carrot fa-2x"></i> <br />Fruits & Breads</div>
            <div className='card'><i class="fa-solid fa-wine-glass fa-2x"></i> <br />Fruits & veges</div>
        </div>
    </div>
  )
}

export default Category