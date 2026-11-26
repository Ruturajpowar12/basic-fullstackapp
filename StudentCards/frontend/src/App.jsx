import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

function App() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axios
      .get("/api/students")
      .then((res) => {
        console.log("Is array:", Array.isArray(res.data), res.data);
        setCards(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Failed to fetch students:", err);
        setCards([]);
      });
  }, []);

  return (
    <div className="min-h-screen w-full bg-pink-700 p-5">
      <h1 className="text-center text-5xl font-extrabold text-white mt-7 mb-5">
        Student cards
      </h1>
      <div className="flex gap-7 flex-wrap justify-center">
        {Array.isArray(cards) &&
          cards.map((val) => (
            <Card
              key={val.rollno}
              img={val.img}
              name={val.name}
              rollno={val.rollno}
            />
          ))}
      </div>
    </div>
  );
}

export default App;
