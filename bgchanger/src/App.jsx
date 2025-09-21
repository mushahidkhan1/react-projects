import { useState } from "react";
import Btn from "./components/Button";

function App() {
  let data = [
    {
      color: "bg-red-500",
      name: "Red",
      count: 0,
    },
    {
      color: "bg-green-500",
      name: "Green",
      count: 0,
    },
    {
      color: "bg-yellow-500",
      name: "Yellow",
      count: 0,
    },
    {
      color: "bg-blue-500",
      name: "Blue",
      count: 0,
    },
    {
      color: "bg-pink-500",
      name: "Pink",
      count: 0,
    },
  ];
  const [color, setColor] = useState("bg-gray-400");

  return (
    <>
      <div
        className={`w-full h-screen ${color} flex items-end justify-center p-10 text-white`}
      >
        <div className="w-[90%] h-15 bg-amber-100 rounded-md flex items-center justify-around mx-1">
          {data &&
            data.map((element) => <Btn data={element} setColor={setColor} />)}
        </div>
      </div>
    </>
  );
}

export default App;
