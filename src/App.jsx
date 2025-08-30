import bgPatternTop from "./images/bg-pattern-top.svg";
import bgPatternBottom from "./images/bg-pattern-bottom.svg";
import bgPatternCard from "./images/bg-pattern-card.svg";
import Avatar from "./images/image-victor.jpg";

function App() {
  return (
    <main className="bg-blue-400 relative h-dvh flex justify-center items-center">
      <img
        src={bgPatternTop}
        alt="background pattern top"
        className="absolute -top-2/4 -left-2/4 overflow-hidden"
      />
      <img
        src={bgPatternBottom}
        alt="background pattern bottom"
        className="absolute -bottom-2/4 -right-2/4 overflow-hidden"
      />
      <div className="z-10 relative text-center bg-white rounded-2xl">
        <header className="w-auto flex items-center flex-col">
          <img
            src={bgPatternCard}
            alt="background pattern card"
            className="rounded-tr-2xl rounded-tl-2xl"
          />
          <img
            src={Avatar}
            alt="image victor"
            className="rounded-full text-center relative -top-12 border-3 border-white"
          />
        </header>
        <div className="-mt-7">
          <h3 className="font-semibold text-gray-800 text-xl">
            Victor Crest <span className="text-gray-400 ">26</span>
          </h3>
          <p className="text-gray-400 text-sm">London</p>
        </div>
        <div className="w-auto flex justify-center mb-6 mt-12">
          <div className="flex justify-between w-4/5">
            <div>
              <h3 className="font-bold text-xl text-gray-800">80k</h3>
              <p className="text-sm text-gray-400">Followers</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-xl">803k</h3>
              <p className="text-sm text-gray-400">Likes</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-xl">1.4k</h3>
              <p className="text-sm text-gray-400">Photos</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;

/*   Victor Crest
  26
  London

  80K
  Followers

  803K
  Likes

  1.4K
  Photos
*/
