 "use client"
 import Link from "next/link";
import { CiHeart, CiSearch } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";
import { usePathname } from "next/navigation";


export default function Header(){
    const pathname = usePathname();
    function getBackGroundColor(){
        switch (pathname){
            case "/":
                return "bg-[#FBEBB5]";
                default:
                    return "bg-white"

        }
    }
    return(
        <nav>
        <div className={` w-[1440px] h-[100px] flex justify-center items-center  ${getBackGroundColor()}`}>       
<div className="  flex justify-between items-center" >
<ul className="flex gap-x-8 mr-56" >
    
                        <li>
                            <Link className="hover:underline" href={'/'}>Home</Link>
                        </li>
                        <li>
                            <Link className="hover:underline" href={'/'}>about</Link>
                        </li>
                        <li>
                            <Link className="hover:underline" href={'/Contact'}>contect</Link>
                        </li>
                        <li>
                            <Link className="hover:underline" href={'/Shop'}> Shop </Link>
                        </li>
                        
                    </ul>
<CiSearch className="w-10 h-10  text-black ml-10  justify-end" />
<CiHeart   className="w-10 h-10 text-black ml-10 justify-end "/>
<MdOutlineShoppingCart  className="w-10 h-10 text-black ml-10 justify-end"/>
    </div>
    </div>
    </nav>
    
    );
};