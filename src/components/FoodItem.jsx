import Image from 'next/image'
import React from 'react'

const FoodItem = ({id,name,price,description,image}) => {
  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <Image src={image} />
      </div>
    </div>
  )
}

export default FoodItem
