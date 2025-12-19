import React from 'react'

const Header = () => {
  return (
      <div className="header h-[34vw] my-[34px] bg-[url('/assets/header_img.png')] bg-no-repeat bg-contain relative">
        <div className="header-content absolute flex flex-col items-start gap-[1.5vw] max-w-[50%] bottom-[10%] left-[6vw]">
            <h2 className='font-semibold text-white text-[4.5vw] '>Order your favorite food here</h2>
            <p className='text-white text-[1vw]'>Choose from a diverse menu featuring a dectable array of dishes crafted with finest
                ingredients and culinary expertise. Our mission to satisfy your ravings and elevate your dining experiences, one delecious meal at 
                a time. </p>
            <button className='border-0 text-[#747474] font-semibold py-[1vw] px-[2.3vw] rounded-full text-[1vw] bg-white'>View Menu</button>
        </div>
      </div>
  )
}

export default Header
