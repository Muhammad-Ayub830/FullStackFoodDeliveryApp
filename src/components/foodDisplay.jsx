'use client'
import { StoreContext } from '@/storeContext/storeContext'
import React, { useContext } from 'react'

const FoodDisplay = () => {
    const {food_list} = useContext(StoreContext)
  return (
    <div id='food-display' className=''>
      <h2 className=''>Top dishes near you</h2>
    </div>
  )
}

export default FoodDisplay
