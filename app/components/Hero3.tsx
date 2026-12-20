import Image from "next/image";

export default function Hero3(){
    return (
        <div className="bg-[#FFF9E5] flex justify-between">
            <div>
                <Image src={'/Images/Asgaard sofa 1.png'} width={900} height={900} alt="sofa"></Image>
            </div>
            <div className="flex flex-col mt-64 mr-32">
            <span className="ml-24 text-1xl font-bold">New Arrivals</span>
            <span className="text-5xl font-bold mt-3">Asgaard sofa</span>
            <button className="mt-10  border-2 border-black p-4 ml-2 mr-2 rounded-sm">Order Now</button>
            </div>
        </div>
    )
}