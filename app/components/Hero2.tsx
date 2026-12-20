import Image from "next/image";

export default function Hero2(){
    return(
        <div>
            <h1 className="flex justify-center items-center text-2xl font-bold mt-10">Top Picks For You</h1>
            <p className="flex justify-center items-center mt-4">Find a bright ideal to suit your taste with our great selection of suspension, floor and table lights.</p>
            <div className="flex justify-between">
                <div className="ml-20">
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
            </div>
            <div className="flex justify-center items-center mt-10 underline underline-offset-8 mb-10">
                <h4>View More</h4>
            </div>
            
        </div>
    )
}