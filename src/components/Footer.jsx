import React from "react";
import logo from "../assets/svg/footer-logo.svg";

const Footer = () => {
    return (
        <footer className="bg-[#1a1a1a] py-16 flex justify-center">
            <div className="w-full max-w-[1248px] flex gap-8 justify-between">
                <div className="w-[336px] flex flex-col gap-4">
                    <img src={logo} alt="#" className="pb-4 w-36" />
                    <p className="text-[#808080] text-sm leading-relaxed">
                        Morbi cursus porttitor enim lobortis molestie. Duis
                        gravida turpis dui, eget bibendum magna congue nec.
                    </p>
                    <div className="flex items-center gap-2 text-white mt-4 flex-wrap">
                        <p className="font-medium">(219) 555-0114</p>
                        <span className="text-[#808080]">or</span>
                        <p className="font-medium">Proxy@gmail.com</p>
                    </div>
                </div>

                <div className="flex flex-col gap-2 w-[150px]">
                    <p className="font-medium text-lg text-white">My Account</p>
                    <p className="font-normal text-sm text-[#999]">
                        My Account
                    </p>
                    <p className="font-normal text-sm text-[#999]">
                        Order History
                    </p>
                    <p className="font-normal text-sm text-white">
                        Shopping Cart
                    </p>
                    <p className="font-normal text-sm text-[#999]">Wishlist</p>
                </div>

                <div className="flex flex-col gap-2 w-[150px]">
                    <p className="font-medium text-lg text-white">Helps</p>
                    <p className="font-normal text-sm text-[#999]">Contact</p>
                    <p className="font-normal text-sm text-[#999]">Faqs</p>
                    <p className="font-normal text-sm text-[#999]">
                        Terms & Condition
                    </p>
                    <p className="font-normal text-sm text-[#999]">
                        Privacy Policy
                    </p>
                </div>

                <div className="flex flex-col gap-2 w-[150px]">
                    <p className="font-medium text-lg text-white">Proxy</p>
                    <p className="font-normal text-sm text-[#999]">About</p>
                    <p className="font-normal text-sm text-[#999]">Shop</p>
                    <p className="font-normal text-sm text-[#999]">Product</p>
                    <p className="font-normal text-sm text-[#999]">
                        Track Order
                    </p>
                </div>

                <div className="flex flex-col gap-2 w-[150px]">
                    <p className="font-medium text-lg text-white">Categories</p>
                    <p className="font-normal text-sm text-[#999]">
                        Fruit & Vegetables
                    </p>
                    <p className="font-normal text-sm text-[#999]">
                        Meat & Fish
                    </p>
                    <p className="font-normal text-sm text-[#999]">
                        Bread & Bakery
                    </p>
                    <p className="font-normal text-sm text-[#999]">
                        Beauty & Health
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
