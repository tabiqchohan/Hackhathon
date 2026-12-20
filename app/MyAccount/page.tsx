import Image from "next/image"
import { IoIosArrowForward } from "react-icons/io";
import Footer from "../components/Footer";

export default function MyAccount(){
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
                <h1 className="text-5xl font-bold">My Account</h1>
                <span className="mt-4 text-lg flex items-center space-x-1">
              <span>Home</span>
              <IoIosArrowForward className="w-4 h-4" />
              <span>My account</span>
            </span>
              </div>
            </div>
            <div className="flex justify-start">
                <div className="flex flex-col mt-20 ml-32 gap-5">
                    <h1 className="text-2xl font-bold">Log In</h1>
                    <span>Username or email address</span>
                    <input type="email"
                    placeholder=""
                    className="border border-gray-400 w-[423] h-[75] rounded-lg"
                    />
                    <span>Password</span>
                    <input type="password"
                    placeholder=""
                    className="border border-gray-400 w-[423] h-[75] rounded-lg"
                    />
                    <div className="">
                    <input type="checkbox" 
                    id="terms"
                    className="border border-gray-400 w-5 h-5 rounded-lg mt-5"
                    />
                          <label htmlFor="terms" className="text-gray-700 ml-5">
                          Remember me
      </label>
      </div>
      <div>

<button className="border border-black rounded-lg w-[215] h-[64] font-bold">Log In</button>
    <span className="ml-5">Lost Your Password?</span>
</div>
                </div>
                <div className="flex flex-col ml-56 mt-20 gap-5">
                    <h1 className="text-2xl font-bold">Register</h1>
                    <span>Email address</span>
                    <input type="email"
                    placeholder=""
                    className="border border-gray-400 w-[423] h-[75] rounded-lg"
                    />
                    <p>A link to set a new password will be sent to your email <br /> address.</p>
                    <p>Your personal data will be used to support your <br /> experience throughout this website, to manage access <br /> to your account, and for other purposes described in our <br /> privacy policy.</p>
              <button className="border border-black  rounded-lg w-[215] h-[64] mt-6 mb-20">Register</button>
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