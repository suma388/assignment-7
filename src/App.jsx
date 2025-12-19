import { useEffect, useState } from "react";
import "./App.css";
import Banner from "./component/banner/Banner";
import Navbar from "./component/navber/Navbar";
import { GoHeart } from "react-icons/go";
import Cards from "./component/cards/Cards";
import Card from "./component/card/Card";
import History from "./component/card/History";
import Defult from "./component/card/Defult";

function App() {
  const [fetchData, setFetchData] = useState([]);
  const [storys, setStory] = useState([]);
  const [money, setMoney] = useState(0);
  useEffect(() => {
    fetch("cards.json")
      .then((res) => res.json())
      .then((data) => setFetchData(data));
  }, []);
  const addToFavorite = (card) => {
    alert("Item Added To Favorite");
    const newStory = [...storys, card];
    setStory(newStory);
    addTotalMoney(card);
  };
  const addTotalMoney = (card) => {
    const newMoney = money;
    setMoney(newMoney + card.currentBidPrice);
  };
  return (
    <>
      <div className="main-div bg-[#ebf0f5]">
        <Navbar></Navbar>
        <Banner></Banner>
        <div className="main-container flex gap-5 p-20">
          <div className="letf-side-box bg-white rounded-xl p-5">
            <Cards fetchData={fetchData} addToFavorite={addToFavorite}></Cards>
          </div>
          <div className="right-side-box w-[40%] rounded-xl bg-white p-6">
            <h3 className="flex justify-center items-center gap-1.5 font-medium text-3xl pb-4 border-b-2 border-slate-200">
              <GoHeart size={30} /> Favorite Items
            </h3>
            <div className="mt-10 text-center pb-10 border-b-2 border-slate-200">
              {storys.map((story) => (
                <Defult key={story.title} story={story.id}></Defult>
              ))}
              {storys.map((story) => (
                <History key={story.id} story={story}></History>
              ))}
            </div>
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold mt-8">Total bids Amount</h3>
              <h3 className="text-xl font-semibold mt-8">{money}</h3>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
