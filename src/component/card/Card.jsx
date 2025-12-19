import React from "react";
import { GoHeart } from "react-icons/go";
const Card = ({ card, addToFavorite }) => {
  // console.log(card);
  return (
    <div className="border-2 border-slate-200 rounded-lg p-5 shadow-lg">
      <img className="w-96 h-56" src={card.image} alt="" />
      <h2 className="text-xl font-semibold mt-3">{card.title}</h2>
      <div className="flex justify-between items-center">
        <div className="text-left mt-3">
          <p className="text-lg font-bold">
            CurrentBidPrice : ${card.currentBidPrice}
          </p>
          <p className="text-lg font-bold">Time Left : {card.timeLeft}</p>
        </div>
        <div>
          <button
            onClick={() => addToFavorite(card)}
            className="cursor-pointer hover:text-red-500 "
          >
            <GoHeart size={25} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
