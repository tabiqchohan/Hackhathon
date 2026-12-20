import Image from "next/image";
import { FaRegClock } from "react-icons/fa6";
import { CiCalendarDate } from "react-icons/ci";


export default function Blogs(){
    return(
        <div>
            <div className=" justify-center items-center flex flex-col">
                <h1 className="text-2xl font-bold mt-16 mb-5">Our Blogs</h1>
                <p>Find a bright ideal to suit your taste with our great selection</p>
            </div>
            <div className="flex justify-center gap-10 mt-10">
                <div className="ml-10">
                     <Image src={'/Images/Rectangle 13.png'} width={400} height={400} alt="blogs"></Image>
                     <div className="flex flex-col items-center mt-10">
                        <span className="text-2xl ">Going all-in with millennial design</span>
                        <span className="font-bold underline underline-offset-8 mt-2">Read More</span>
                        <span className="mt-2 flex items-center space-x-2">
  <span className="flex items-center">
    <FaRegClock className="w-3 h-3 mr-1" />
    <span>5 min</span>
  </span>
  <span className="flex items-center">
    <CiCalendarDate className="w-3 h-3 mr-1" />
    <span>12th Oct 2022</span>
  </span>
</span>
                        
                     </div>
                </div>
                <div>
                     <Image src={'/Images/Rectangle 14.png'} width={400} height={400} alt="blogs"></Image>
                     <div className="flex flex-col items-center mt-10">
                        <span className="text-2xl ">Going all-in with millennial design</span>
                        <span className="font-bold underline underline-offset-8 mt-2">Read More</span>
                        <span className="mt-2 flex items-center space-x-2">
  <span className="flex items-center">
    <FaRegClock className="w-3 h-3 mr-1" />
    <span>5 min</span>
  </span>
  <span className="flex items-center">
    <CiCalendarDate className="w-3 h-3 mr-1" />
    <span>12th Oct 2022</span>
  </span>
</span>
                        
                     </div>
                </div>
                <div>
                     <Image src={'/Images/Rectangle 15.png'} width={400} height={400} alt="blogs"></Image>
                     <div className="flex flex-col items-center mt-10">
                        <span className="text-2xl ">Going all-in with millennial design</span>
                        <span className="font-bold underline underline-offset-8 mt-2">Read More</span>
                        <span className="mt-2 flex items-center space-x-2">
  <span className="flex items-center">
    <FaRegClock className="w-3 h-3 mr-1" />
    <span>5 min</span>
  </span>
  <span className="flex items-center">
    <CiCalendarDate className="w-3 h-3 mr-1" />
    <span>12th Oct 2022</span>
  </span>
</span>
                        
                     </div>
                </div>
            </div>
            <span className="flex justify-center items-center mt-10 underline underline-offset-8 mb-10">View All Post</span>
        </div>
    )
}