import React from "react";
import "../css/card-review.css";

export default function Card_Show() {
  const cards = [
    {
      title: "Card 1",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      title: "Card 2",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      title: "Card 3",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
  ];

  return (
    <div className="cards-container p-8">
      {cards.map((card, index) => (
        <div className="card" key={index}>
          <div className="title-1">{card.title}</div>
          <div className="content">{card.content}</div>

          <div className="bar">
            <div className="emptybar"></div>
            <div className="filledbar"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
