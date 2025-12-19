const History = ({ story }) => {
  const removeCard = (story) => {
    const remove = document.getElementById(story.id);
    console.log(story);
    if (remove) {
      remove.style.display = "none"; // === এর পরিবর্তে = ব্যবহার করো
    }
  };

  return (
    <div id={story.id}>
      {" "}
      {/* এই div-এ id add করেছি */}
      <div className={`history-card ${story.id ? "block" : "hidden"}`}>
        <div className="flex items-center justify-center pb-3 border-b-2 border-slate-100 mb-3">
          <img className="w-25" src={story?.image} alt="" />
          <div className="ml-4 mr-3 text-left text-lg font-semibold">
            <h3>{story.title}</h3>
            <p>
              ${story.currentBidPrice}
              <span className="ml-4">Bids: {story.bidsCount}</span>
            </p>
          </div>
          <div>
            <button
              onClick={() => removeCard(story)}
              className="font-bold cursor-pointer text-red-500 hover:text-red-700"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
