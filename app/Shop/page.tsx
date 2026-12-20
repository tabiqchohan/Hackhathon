
import Image from "next/image";
import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { LuGalleryVertical } from "react-icons/lu";
import Footer from "../components/Footer";



export default function Shop(){
    return(
        <div className=" ">
          <div className="relative w-full h-[316px]">
  {/* بیک گراؤنڈ تصویر */}
  <Image
    src={'/Images/Rectangle 1.png'}
    alt="backgroundImage"
    fill
    className="object-cover"
  />

  {/* لوگو اور ٹیکسٹ */}
  <div className="absolute inset-0 flex flex-col items-center justify-center">
    {/* لوگو */}
    <Image
      src={'/Images/Meubel House_Logos-05.png'}
      width={77}
      height={77}
      alt="logo"
    />
    {/* Text */}
    <h1 className="text-5xl font-bold">Shop</h1>
    <span className="mt-4 text-lg flex items-center space-x-1">
  <span>Home</span>
  <IoIosArrowForward className="w-4 h-4" />
  <span>Shop</span>
</span>
  </div>
</div>
<div className="w-1440px h-100px bg-[#FAF4F4] flex justify-start mt-5 ">
<Image src={'/Images/system-uicons--filtering.svg'}width={25} height={25} alt="icons" className="ml-10 mt-10 mb-10"/>
<span className="ml-5 mt-10 mb-10 text-2xl">Filter</span>
<LuGalleryVertical className="w-5 h-5 ml-5 mt-12" />
<div className="flex items-center">
<div className="border-l-2 border-[#9F9F9F] h-7 ml-10"></div>
<span className="ml-10 ">Showing 1–16 of 32 results</span>
</div>
<span className="ml-72 mt-12 text-2xl">Show</span>
<span className="border-2 h-12 w-12 flex items-center ml-5 mt-10 pl-3 text-[#9F9F9F] bg-white">16</span>
<span className="mt-12 text-2xl ml-5">Short by</span>
<span className="ml-5 mt-12 border-2 h-10 w-32 pl-3 pt-2 text-[#9F9F9F] bg-white">Default</span>
</div>

    <div className="grid grid-cols-4">
            <div className="ml-20 mt-5 ">
                <Image src={'/Images/Trenton modular sofa_3 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col">
                    <span className="mt-5">Trenton modular sofa_3</span>
                    <span>Rs. 25,000.00</span>
                </div>
                </div>
                <div className="mt-16">
                <Image src={'/Images/Granite dining table with dining chair 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col">
                    <span className="mt-5">Granite dining table with dining chair</span>
                    <span>Rs. 25,000.00</span>
                </div>
                </div>


                <div className="mr-5">
                <Image src={'/Images/Outdoor bar table and stool 1.png'}width={250} height={250} alt="hero"></Image>
                
                <div className="flex flex-col">
                    <span className="mt-5">Outdoor bar table and stool</span>
                    <span>Rs. 25,000.00</span>
                </div>
                </div>

                <div className="mt-16 mr-20">
                <Image src={'/Images/Plain console with teak mirror 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col">
                    <span className="mt-5">Plain console with teak mirror</span>
                    <span>Rs. 25,000.00</span>
                </div>
                </div>
                
                
            <div className="ml-16 mt-16">
                <Image src={'/Images/Grain coffee table 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col mt-5">
                    <span className="mt-5">Grain coffee table</span>
                    <span>Rs. 15,000.00</span>
                </div>
                </div>
                <div className="mt-16">
                <Image src={'/Images/Kent coffee table 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col mt-5">
                    <span className="mt-5">Kent coffee table</span>
                    <span>Rs. 225,000.00</span>
                </div>
                </div>


                <div className="mr-5">
                <Image src={'/Images/Round coffee table_color 2 1.png'}width={250} height={250} alt="hero"></Image>
                
                <div className="flex flex-col">
                    <span className="mt-5">Round coffee table_color 2</span>
                    <span>Rs. 251,000.00</span>
                </div>
                </div>

                <div className="mt-16 mr-20">
                <Image src={'/Images/Reclaimed teak coffee table 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col mt-6">
                    <span className="mt-5">Reclaimed teak coffee table</span>
                    <span>Rs. 25,200.00</span>
                </div>
                </div>
                
            <div className="ml-20 mt-40">
                <Image src={'/Images/Plain console_ 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col mt-5">
                    <span className="mt-5">Plain console_</span>
                    <span>Rs. 258,200.00</span>
                </div>
                </div>
                <div className="mt-16">
                <Image src={'/Images/Reclaimed teak Sideboard 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col">
                    <span className="mt-5">Reclaimed teak Sideboard</span>
                    <span>Rs. 20,000.00</span>
                </div>
                </div>


                <div className="mr-5 mt-16">
                <Image src={'/Images/SJP_0825  1.png'}width={250} height={250} alt="hero"></Image>
                
                <div className="flex flex-col mt-10">
                    <span className="mt-5">SJP_0825 </span>
                    <span>Rs. 200,000.00</span>
                </div>
                </div>

                <div className="mt-20 mr-20">
                <Image src={'/Images/Bella chair and table 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col mt-10">
                    <span className="mt-5">Bella chair and table</span>
                    <span>Rs. 100,000.00</span>
                </div>
                </div>
                <div className="ml-5  mt-20">
                <Image src={'/Images/Granite square side table 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col">
                    <span className="mt-5">Granite square side table</span>
                    <span>Rs. 28,800.00</span>
                </div>
                </div>
                <div className="mt-24">
                <Image src={'/Images/Asgaard sofa 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col">
                    <span className="mt-5">Asgaard sofa</span>
                    <span>Rs. 250,000.00</span>
                </div>
                </div>


                <div className="mr-5 mt-24">
                <Image src={'/Images/Maya sofa three seater 1.png'}width={250} height={250} alt="hero"></Image>
                
                <div className="flex flex-col mt-20">
                    <span className="mt-5">Maya sofa three seater</span>
                    <span>Rs. 115,000.00</span>
                </div>
                </div>

                <div className="mt-16 mr-20">
                <Image src={'/Images/Outdoor sofa set 1.png'}width={250} height={250} alt="hero"></Image>
                <div className="flex flex-col mt-12">
                    <span className="mt-5">Outdoor sofa set</span>
                    <span>Rs. 244,000.00</span>
                </div>
                </div>
                </div>
                <div className="flex justify-center items-center mt-10 mb-10">
                    <span className="border-2 rounded-md border-white h-10 w-10 ml-3 mt-10 mb-10 bg-[#FBEBB5] pl-3 pt-2">1</span>
                    <span className="border-2 rounded-md border-white h-10 w-10 ml-3 mt-10 mb-10 bg-[#FFF9E5] pl-3 pt-2">2</span>
                    <span className="border-2 rounded-md border-white h-10 w-10 ml-3 mt-10 mb-10 bg-[#FFF9E5] pl-3 pt-2">3</span>
                    <span className="border-2 rounded-md border-white h-10 w-14 ml-3 mt-10 mb-10 bg-[#FFF9E5] pl-3 pt-2">Next</span>
                </div>
                <div className=" w-1440px  h-300px flex justify-between bg-[#FAF4F4] ">
                    <div className="mt-20 mb-20 ml-10">
                        <h1 className="text-2xl font-bold">Free Delivery</h1>
                        <p className="text-[#9F9F9F]">For all oders over $50, consectetur <br /> adipim scing elit.</p>
                    </div>
                    <div className="mt-20 mb-20">
                        <h1 className="text-2xl font-bold">90 Days Return</h1>
                        <p className="text-[#9F9F9F]">If goods have problems, consectetur <br /> adipim scing elit.</p>
                    </div>
                    <div className="mt-20 mb-20">
                        <h1 className="text-2xl font-bold mr-10">Secure Payment</h1>
                        <p className="text-[#9F9F9F] mr-10">100% secure payment, consectetur <br /> adipim scing elit.</p>
                    </div>
                </div>
                <Footer/>
        </div>
    )
};