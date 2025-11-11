import { useState, useEffect } from "react";

function App() {
  const [color, setColor] = useState("black");
  const [copied, setCopied] = useState(false);
  const [gradient, setGradient] = useState("");
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage on page load
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites"));
    if (saved) setFavorites(saved);
  }, []);

  // Generate random gradient
  function randomGradient() {
    const randomColor1 =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
    const randomColor2 =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
    return `linear-gradient(to right, ${randomColor1}, ${randomColor2})`;
  }

  // Generate random solid color
  const randomColor = () => {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
  };

  // Copy color
  const handleCopy = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Save favorite color or gradient
  const saveFavorite = () => {
    const newColor = gradient || color;
    if (!favorites.includes(newColor)) {
      const updatedFavorites = [...favorites, newColor];
      setFavorites(updatedFavorites);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    }
  };
  const resetAll = () => {
    setColor("olive");
    setGradient("");
    setFavorites([]);
    localStorage.removeItem("favorites");
  };

  const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "pink",
    "orange",
    "purple",
    "cyan",
    "gray",
    "brown",
    "violet",
    "lime",
    "black",
    "white",
  ];

  return (
    <>
      <div
        className="w-full min-h-screen flex flex-col items-center transition-all duration-500"
        style={{
          background: gradient || color,
          transition: "background 0.6s ease-in-out",
        }}
      >
        <h1 className="text-white text-3xl text-center p-6 font-bold tracking-wide">
          🎨 COLOR CHANGER
        </h1>

        <div className="grid grid-cols-4 gap-5 mb-8 p-6 sm:grid-cols-5">
          {colors.map((clr, index) => (
            <button
              key={index}
              className="h-16 w-24 rounded-xl text-white font-semibold shadow-lg hover:scale-110 transition border border-white/20"
              style={{ backgroundColor: clr }}
              onClick={() => {
                setGradient("");
                setColor(clr);
              }}
              title={clr}
            >
              {clr}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-5 mb-6">
          <button
            className="text-white bg-amber-700 px-5 py-2 rounded-2xl htransition-all duration-300 ease-in-out active:scale-95 active:bg-gray-400 p-4 "
            onClick={() => {
              setGradient("");
              setColor(randomColor());
            }}
          >
            🎲 Random Color
          </button>

          <button
            className="text-white bg-amber-700 px-5 py-2 rounded-2xl transition-all duration-300 ease-in-out active:scale-95 active:bg-gray-400 p-4 "
            onClick={() => setGradient(randomGradient())}
          >
            🌈 Gradient Color
          </button>

          <button
            className="text-white bg-amber-700 px-5 py-2 rounded-2xl transition-all duration-300 ease-in-out active:scale-95 active:bg-gray-400 p-4 "
            onClick={saveFavorite}
          >
            ⭐ Save Favorite
          </button>
        </div>

        <div className="flex items-center gap-3 text-white text-lg mb-6">
          <p className="font-semibold">
            Current Color: {gradient ? gradient : color}
          </p>
          <button
            className="bg-amber-700 px-4 py-2 rounded-2xl  transition-all duration-300 ease-in-out active:scale-95 active:bg-gray-400 p-4 "
            onClick={handleCopy}
          >
            📋 Copy
          </button>
          {copied && (
            <span className="text-green-300 font-semibold">Copied!</span>
          )}

          <button
            className="bg-amber-700 px-4 py-2 rounded-2xl  transition-all duration-300 ease-in-out active:scale-95 active:bg-gray-400 p-4 "
            onClick={() => {
              resetAll();
            }}
          >
            Reset
          </button>
        </div>

        {favorites.length > 0 && (
          <div className="mt-8 w-[80%]">
            <h2 className="text-white text-xl mb-3 text-center font-semibold">
              💖 Your Favorite Colors
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {favorites.map((fav, index) => (
                <button
                  key={index}
                  className="h-16 w-24 rounded-lg border border-white/30 hover:scale-110 transition shadow-md"
                  style={{ background: fav }}
                  onClick={() => {
                    if (fav.includes("gradient")) setGradient(fav);
                    else {
                      setGradient("");
                      setColor(fav);
                    }
                  }}
                  title={fav}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
