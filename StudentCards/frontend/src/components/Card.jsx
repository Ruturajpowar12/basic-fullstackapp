import React from "react";

function Card({ name, img, rollno }) {
  return (
    <div className="bg-white shadow-2xl rounded-xl p-4 text-black h-[300px] w-[300px]">
      <img
        src={img}
        alt={name}
        className="rounded shadow-2xl h-[170px] pl-11 "
      />
      <h3 className=" font-bold text-3xl text-center pt-3 ">{name}</h3>
      <p className="font-bold text-3xl text-center pt-3">{rollno}</p>
    </div>
  );
}

export default Card;
