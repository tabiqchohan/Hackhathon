 import Image from "next/image"
 export default function Hero1(){
    return (
        <div className="bg-[#FAF4F4] flex justify-between ">
    <div className="ml-20 mt-10">
        <Image src={'/Images/Granite square side table 1.png'} width={500} height={500} alt="hero image"></Image>
        <div>
        <h2 className="text-2xl font-bold ml-48 ">Side table</h2>
<h3 className="font-medium ml-48 mt-2 underline underline-offset-8 mb-20">View More</h3>
</div>
    </div>
    <div className="mr-20 mt-20">
    <Image src={'/Images/Cloud sofa three seater + ottoman_3 1.png'} width={500} height={500} alt="hero image"></Image>
    <h2 className="text-2xl font-bold ml-28  ">Side table</h2>
<h3 className="font-medium ml-28 mt-2 underline underline-offset-8 mb-20">View More</h3>
    </div>
</div>
     
    )
}