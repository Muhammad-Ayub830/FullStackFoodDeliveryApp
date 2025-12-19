import React from 'react'
import { menu_list } from '../../public/assets/assets'
import Image from 'next/image'

const ExploreMenu = ({category,setCategory}) => {
    return (
        <div className='explore-menu flex flex-col gap-5'>
            <h1 className='font-semibold text-[#262626] text-[2em]'>Explore Menu</h1>
            <p className='max-w-[60%] text-[#808080]'>Choose from a diverse menu featuring a dectable array of dishes crafted with finest
                ingredients and culinary expertise. Our mission to satisfy your ravings and elevate your dining experiences, one delecious meal at
                a time.</p>
                <div className=" eplore-menu-list flex items-center justify-between  gap-7 text-center my-5 overflow-x-scroll">
                    {
                        menu_list.map((item,index)=>(
                            <div className="explore-menu-list-item shrink-0" key={index} onClick={()=>setCategory(prev=>prev==item.menu_name ? "All" :item.menu_name)}>
                                
                                <Image src={item.menu_image}  width={125} className={`${category==item.menu_name ? "active" : ""} rounded-full  cursor-pointer transition-normal duration-400`} />
                                <p className='mt-[10px] text-[#747474] cursor-pointer'>{item.menu_name}</p>
                            </div>
                        ))
                    }
                </div>
                <hr className="my-[10px] h-[2px] bg-[#e2e2e2] border-0" />
        </div>
    )
}

export default ExploreMenu
