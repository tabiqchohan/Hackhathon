import Image from "next/image";
import { IoIosArrowForward } from "react-icons/io";
import { IoMdStarOutline } from "react-icons/io";
import Footer from "../components/Footer";


export default function SingleProduct(){
    return(
        <div>
            <div className="flex justify-start ml-20 gap-10">
            <span className="mt-4 text-lg flex items-center space-x-1">
            <span className="ml-10 text-[#9F9F9F]">Home</span>
                  <IoIosArrowForward className="w-4 h-4 ml-10" />
                
                <span className="ml-10 text-[#9F9F9F]">Shop</span>
                  <IoIosArrowForward className="w-4 h-4 ml-10" />
<div className="border-l-2 border-[#9F9F9F] h-8 ml-10">
                <span className="flex items-center ml-10 space-x-2 pl-2">Asgaard sofa</span>
                </div>
                </span>
            </div>
            <div className="flex justify-start">
            <div className="flex flex-col gap-10 ml-20 mt-10 ">
                <Image src={'/Images/Outdoor sofa set 1.png'} width={83} height={60} className="bg-[#FFF9E5] items-center rounded-lg" alt="sofa"/>
                <Image src={'/Images/Outdoor sofa set_2 1.png'} width={83} height={60} className="bg-[#FFF9E5] items-center rounded-lg pb-3" alt="sofa"/>
                <Image src={'/Images/Stuart sofa 1.png'} width={83} height={60} className="bg-[#FFF9E5] items-center rounded-lg" alt="sofa"/>
                <Image src={'/Images/Maya sofa three seater 1.png'} width={83} height={60} className="bg-[#FFF9E5] items-center rounded-lg pt-3 pb-3" alt="sofa"/>
                </div>
<div className="ml-10 mt-10">
    <Image src={'/Images/Asgaard sofa 1.png'} width={481} height={491} className="bg-[#FFF9E5]" alt="sofa"/>
</div>
<div className="flex flex-col mt-20 ml-20 gap-3">
    <h1 className="text-5xl font-bold">Asgaard sofa</h1>
    <span className="text-[#9F9F9F]">Rs. 250,000.00</span>
    <span className="flex items-center space-x-2">
  <IoMdStarOutline className="text-[#FFDA5B]" />
  <IoMdStarOutline className="text-[#FFDA5B]" />
  <IoMdStarOutline className="text-[#FFDA5B]" />
  <IoMdStarOutline className="text-[#FFDA5B]" />
  <span className="flex items-center space-x-2 pl-2 border-l-2 border-gray-300 text-sm text-[#9F9F9F]">
    5 Customer Review
  </span>
</span>
<p>Setting the bar as one of the loudest speakers in its class, the <br /> Kilburn is a compact, stout-hearted hero with a well-balanced <br /> audio which boasts a clear midrange and extended highs for a <br /> sound.

</p>
<span className="text-[#9F9F9F]">Size</span>
<div className="flex justify-start gap-5 ">
<span className="bg-[#FBEBB5] w-7 h-7 pl-3 pt-1 rounded-sm">L</span>
<span className="bg-[#FAF4F4] w-7 h-7 pl-1 pt-1 rounded-sm">XL</span>
<span className="bg-[#FAF4F4] w-7 h-7 pl-1 pt-1 rounded-sm">XS</span>
</div>
<span className="text-[#9F9F9F]">Color</span>
<div className="flex justify-start gap-5 ">
  <span className="w-8 h-8 rounded-full bg-[#816DFA]"></span>
  <span className="w-8 h-8 rounded-full bg-[#000000]"></span>
  <span className="w-8 h-8 rounded-full bg-[#CDBA7B]"></span>
</div>
<div className="flex justify-start gap-5 mb-10">
  <button className=" flex justify-center border-2 w-28 h-14 rounded-lg pt-2 items-center">-&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+</button>
  <button className="w-40 h-12 border-2  rounded-lg ">Add To Cart</button>
</div>
<hr className="my-4 " />
<div className="flex flex-col text-[#9F9F9F] gap-3">
  <span>SKU   :SS001</span>
  <span>Category :Sofas</span>
  <span>Tags :Sofa, Chair, Home, Shop</span>
  <div className="flex justify-start gap-3 mb-10">
  <span>Share :</span>
  <Image src={'/Images/akar-icons_facebook-fill.png'} width={20} height={20} alt="icon"/>
  <Image src={'/Images/akar-icons_linkedin-box-fill (1).png'} width={20} height={20} alt="icon"/>
  <Image src={'/Images/Vector (1).png'} width={20} height={20} alt="icon"/>
  </div>
  <hr className="my-20" />
</div>
</div>
            </div>
            <div className=" gap-3">
              <div className="flex justify-center gap-10 text-3xl">
  <h1>Description</h1>
  <h1 className="text-[#9F9F9F]">Additional Information</h1>
  <h1 className="text-[#9F9F9F]">Reviews [5]</h1>
  </div>
  <div className="flex flex-col justify-center items-center mt-5 text-[#9F9F9F]">
  <p>Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and <br /> sound of Marshall, unplugs the chords, and takes the show on the road.</p>
  <p className="mt-5">Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest <br /> speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange <br /> and extended highs for a sound that is both articulate and pronounced. The analogue knobs allow you to fine tune the controls <br /> to your personal preferences while the guitar-influenced leather strap enables easy and stylish travel.</p>
  </div>
  <div className="flex justify-center mt-5 mb-10 border-b-0 w-full items-center gap-2">
    <Image src={'/Images/Cloud sofa three seater + ottoman_2 1.png'} width={500} height={500} className="bg-[#FFF9E5]" alt="sofa"/>
    <Image src={'/Images/Cloud sofa three seater + ottoman_1 1.png'} width={550} height={550} className="bg-[#FFF9E5]" alt="sofa"/>
  </div>
</div>
<div>
  <h1 className=" flex justify-center text-3xl font-bold items-center mt-20">Related Products</h1>
  <div className="grid grid-cols-4">
   <div className="ml-20 mt-3 ">
                  <Image src={'/Images/Trenton modular sofa_3 1.png'}width={250} height={250} alt="hero"></Image>
                  <div className="flex flex-col">
                      <span className="mt-1">Trenton modular sofa_3</span>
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
                  </div>
                  <div className="flex justify-center underline underline-offset-8 mt-10 mb-20">
                    <span>View More</span>
                  </div>
</div>
<Footer/>
        </div>
    )
}