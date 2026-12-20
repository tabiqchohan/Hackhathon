import Image from "next/image";

export default function Hero(){
    return(
        <div className="flex justify-between bg-[#FBEBB5]">
         <div>
        <h1 className="text-5xl mt-60 ml-60">Rocket single seater</h1>
        <h3 className="ml-60 mt-5 font-bold underline underline-offset-8">shop now</h3>
    </div>
<div>
    <Image src={'/Images/Rocket single seater 1.png'} width={600} height={200} alt="herro image" className="ml-10 mr-20" ></Image>
</div>

   </div>
    )
}