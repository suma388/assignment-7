import React from "react";
import("./banner.css");

const Banner = () => {
  return (
    <div className="mt-5 mb-20">
      <div className="">
        <img
          className="bg-img"
          src={"https://i.ibb.co.com/gF7RvjBT/Banner-min.jpg"}
          alt=""
        />
      </div>
      <div className="absolute top-70 left-20 space-y-2.5 ">
        {" "}
        <h1 className="font-semibold text-[48px] text-white">
          Bid on Unique Items from <br /> Around the World
        </h1>
        <p className="text-[24px] text-white">
          Discover rare collectibles, luxury goods, and vintage <br /> treasures
          in our curated auctions
        </p>
        <button className="btn text-[20px] font-medium bg-white rounded-2xl">
          Explore Auctions
        </button>
      </div>
    </div>
  );
};

export default Banner;
