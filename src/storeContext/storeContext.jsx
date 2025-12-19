'use client';
import React, { createContext } from 'react'
import { food_list } from '../../public/assets/assets';
export const StoreContext = createContext()
const StoreContextProvider = (props) => {
    const ContextValue = {
      food_list
    }
  return (
   <StoreContext.Provider value={ContextValue}>
    {props.children}
   </StoreContext.Provider>
  )
}

export default StoreContextProvider
