import banner from "../assets/png/banner-big.png";
import bannerSale from "../assets/png/banner-sale.png";
import bannerSpecial from "../assets/png/banner-special.png";

import TruckIcon from "../assets/svg/truck-icon.svg";
import callIcon from "../assets/svg/call-icon.svg";
import cartIcon from "../assets/svg/cart-icon.svg";
import boxIcon from "../assets/svg/box-icon.svg";
import Arrow from "../assets/icon/arrow.svg";
import { PopularCategories } from "../components/popular-categories";

const Home = () => {
    return (
        <main className="bg-white">
            <div className="flex justify-center items-center h-full gap-6 pt-6 pb-6">
                <img src={banner} alt="Banner" />

                <div>
                    <img src={bannerSale} alt="Sale Banner" className="mb-6" />
                    <img src={bannerSpecial} alt="Special Banner" />
                </div>
            </div>

            <div className="container mx-auto bg-white h-32 rounded-[10px] shadow-sm">
                <ul className="flex justify-between items-center py-10 px-8">
                    <li className="flex items-start">
                        <img src={TruckIcon} alt="truck icon" />
                        <div className="ml-4">
                            <p className="mb-2 font-semibold text-gray-900">
                                Free Shipping
                            </p>
                            <p className="text-gray-500">
                                Free shipping on all your orders
                            </p>
                        </div>
                    </li>

                    <li className="flex items-start">
                        <img src={callIcon} alt="call icon" />
                        <div className="ml-4">
                            <p className="mb-2 font-semibold text-gray-900">
                                Customer Support 24/7
                            </p>
                            <p className="text-gray-500">
                                Instant access to support
                            </p>
                        </div>
                    </li>

                    <li className="flex items-start">
                        <img src={cartIcon} alt="cart icon" />
                        <div className="ml-4">
                            <p className="mb-2 font-semibold text-gray-900">
                                100% Secure Payment
                            </p>
                            <p className="text-gray-500">
                                We ensure your money is safe
                            </p>
                        </div>
                    </li>

                    <li className="flex items-start">
                        <img src={boxIcon} alt="box icon" />
                        <div className="ml-4">
                            <p className="mb-2 font-semibold text-gray-900">
                                Money-Back Guarantee
                            </p>
                            <p className="text-gray-500">
                                30 Days Money-Back Guarantee
                            </p>
                        </div>
                    </li>
                </ul>
            </div>

            <div className="w-[1320px] mx-auto mt-[60px]">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900">
                        Popular Categories
                    </h2>
                    <div className="flex items-center gap-2 cursor-pointer">
                        <p className="text-[#00b207] font-medium">View All</p>
                        <img src={Arrow} alt="arrow icon" />
                    </div>
                </div>
                <PopularCategories />
            </div>
        </main>
    );
};

export default Home;
