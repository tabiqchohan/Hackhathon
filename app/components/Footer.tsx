export default function Footer() {
    return (
        <footer className="bg-white p-6">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
                {/* Address Section */}
                <section className="text-sm">
                    <ul className="mt-28 ml-20 text-[#9F9F9F]">
                        <li>400 University Drive Suite 200</li>
                        <li>Coral Gables, FL 33134 USA</li>
                    </ul>
                </section>

                {/* Links Section */}
                <section className="flex flex-col items-center gap-5">
                    <h2 className="font-semibold text-[#9F9F9F]">Links</h2>
                    <ul className="space-y-2 gap-5">
                        <li>Home</li>
                        <li>Shop</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </section>

                {/* Help Section */}
                <section>
                    <h2 className="font-semibold text-[#9F9F9F] gap-5">Help</h2>
                    <ul className="space-y-2 gap-10">
                        <li>Payment Options</li>
                        <li>Returns</li>
                        <li>Privacy Policies</li>
                    </ul>
                </section>

                {/* Newsletter Section */}
                <section className="flex flex-col gap-2">
                    <h2 className="font-semibold text-[#9F9F9F]">Newsletter</h2>
                    <p >Enter Your Email Address</p>
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="border border-gray-300 p-2 rounded w-full"
                    />
                    <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                        Subscribe
                    </button>
                </section>
            </div><br /><br />
            <div className="flex justify-start">
                <span className="flex justify-start">2022 Meubel House. All rights reverved </span>
                <span className="ml-5 text-[#9F9F9F]">by TABIQCHOHAN</span>
            </div>
        </footer>
    );
}
