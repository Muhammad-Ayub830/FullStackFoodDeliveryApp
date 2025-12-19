'use client'
import { StoreContext } from '@/storeContext/storeContext'
import React, { useContext } from 'react'
import FoodItem from './FoodItem'

const FoodDisplay = () => {
    const {food_list} = useContext(StoreContext)
  return (
    <div id='food-display' className=''>
      <h2 className=''>Top dishes near you</h2>
    {
      food_list.map((item,index)=>(
        <FoodItem key={index} id={item.id} name={item.name}
        description={item.description} />
      ))
    }
    </div>
  )
}

export default FoodDisplay
