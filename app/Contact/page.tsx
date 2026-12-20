import Image from "next/image"
import { BsFillClockFill } from "react-icons/bs";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

import { IoIosArrowForward } from "react-icons/io"
import Footer from "../components/Footer";
export default function Contact(){
    return(
        <div>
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
                            <h1 className="text-5xl font-bold">Contact</h1>
                            <span className="mt-4 text-lg flex items-center space-x-1">
                          <span>Home</span>
                          <IoIosArrowForward className="w-4 h-4" />
                          <span>contact</span>
                        </span>
                          </div>
                        </div>
            <div>
                <h1 className="text-5xl flex justify-center items-center font-bold mt-32">Get In Touch With Us</h1>
                <p className="flex justify-center items-center text-center text-[#9F9F9F] mt-5">For More Information About Our Product & Services. Please Feel Free To Drop Us <br />  An Email. Our Staff Always Be There To Help You Out. Do Not Hesitate!</p>
            </div>
            <div className="flex justify-evenly mt-20">
            <div className=" gap-10">
            <div className="flex gap-4 ml-16">
            <FaLocationDot className="w-6 h-6" />
            <h1 className="text-2xl font-bold">Address</h1>
            </div>
            <p className="ml-24 text-sm">236 5th SE Avenue, New <br /> York NY10000, United <br /> States</p>
            <div className="flex ml-16 gap-4 text-1xl font-bold mt-10">
            <FaPhoneAlt className="w-4 h-4" />
            <h1>Phone</h1>
            </div>
            <p className="ml-24 text-sm">Mobile: +(84) 546-6789 <br />
            Hotline: +(84) 456-6789</p>
            <div className="flex ml-16 gap-4 font-bold mt-10">
            <BsFillClockFill className="w-4 h-4" />
            <h1>Working Time</h1>
            </div>
            <p className="ml-24 text-sm">Monday-Friday: 9:00 - <br /> 22:00
            Saturday-Sunday: 9:00 - <br /> 21:00</p>
        </div>
        <div className="mr-28 gap-10">
          <div>
            <h1 className="font-bold">Your name</h1>
            <input type="text"
            placeholder="Abc"
            className="w-[528.75] h-[75] border-2 border-gray-400 rounded-md pl-5  mt-5 mb-5"
            />
          </div>
          <div>
            <h1 className="font-bold">Email address</h1>
            <input type="email"
            placeholder="Abc@def.com"
            className="w-[528.75] h-[75] border-2 border-gray-400 rounded-md pl-5  mt-5 mb-5"
            />
 </div>
          <div>
            <h1 className="font-bold">Subject</h1>
            <input type="text"
            placeholder="This is an optional" 
            className="w-[528.75] h-[75] border-2 border-gray-400 rounded-md pl-5  mt-5 mb-5"
            />
 </div>
          <div>
            <h1 className="font-bold">Message</h1>
            <input type="text"
            placeholder="Hi! i’d like to ask about"
            className="w-[528.75] h-[75] border-2 border-gray-400 rounded-md pl-5  mt-5 mb-5"
            />
 </div>
 <button className="border-2 border-gray-400 w-[237] h-[48]  mt-10 mb-10 rounded-md">Sbumit</button>
        </div>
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
}
