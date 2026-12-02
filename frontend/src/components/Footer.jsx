import React from "react";
import { assets } from "../assets/assets";

function Footer() {
  return (
    <div className="bg-gray-100 border border-gray-300 ">
      <div className="grid grid-cols-4 py-10 px-6 border border-gray-200 ">
        <div className="part1">
          <h1 className="my-2">Velora Store</h1>
          <p className="text-xs opacity-60">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi,
            minima?
          </p>
        </div>

        <div className="part2">
          <h3 className="my-2">SHOP</h3>

          <p className="text-xs opacity-60">Men</p>
          <p className="text-xs opacity-60">Women</p>
          <p className="text-xs opacity-60">Kids</p>
          <p className="text-xs opacity-60">New Arrivals</p>
        </div>

        <div className="part3">
            <h3 className="my-2">Company</h3>

            <p className="text-xs opacity-60">About us</p>
            <p className="text-xs opacity-60">Sustainability</p>
            <p className="text-xs opacity-60">Terms of service</p>
            <p className="text-xs opacity-60">Privacy Policy</p>
        </div>
        
        <div className="part4">
            <h3 className="my-2">Customer Care</h3>

            <p className="text-xs opacity-60">Contact</p>
            <p className="text-xs opacity-60">Shipping & Returns</p>
            <p className="text-xs opacity-60">FAQ</p>
            <p className="text-xs opacity-60">Order Status</p>
        </div>


      </div>

      <p className="text-center text-xs mt-4 p-4 opacity-60">Copyright 2026 All right reserved</p>
    </div>
  );
}

export default Footer;
