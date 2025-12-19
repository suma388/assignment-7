import React from "react";
import Card from "../card/Card";

const Cards = ({ fetchData, addToFavorite }) => {
  // console.log(fetchData);
  return (
    <div>
      <div className="absolute top-200 left-2">
        <h2 className="mx-20 font-medium text-3xl mb-5">Active Auctions</h2>
        <p className="text-xl mx-20 mb-8">
          Discover and bid on extraordinary items
        </p>
      </div>
      <div className="grid grid-cols-2 grid-rows-5 gap-3 ">
        {fetchData.map((card) => (
          <Card key={card.id} card={card} addToFavorite={addToFavorite}></Card>
        ))}
      </div>
    </div>
  );
};

export default Cards;
