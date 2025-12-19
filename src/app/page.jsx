'use client'
import Image from "next/image";
import { assets } from "../../public/assets/assets";
import Navbar from "@/components/Navbar";
import Header from "@/components/header";
import ExploreMenu from "@/components/exploreMenu";
import { useEffect, useState } from "react";
import FoodDisplay from "@/components/foodDisplay";

export default function Home() {
  const [category, setCategory] = useState("All")
  useEffect(() => {
    console.log(category)
  }, [category])
  return (

    <div className="">
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category}/>
    </div>
  );
}
