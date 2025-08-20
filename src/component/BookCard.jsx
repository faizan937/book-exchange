import React from "react";

export default function BookCard({ book, isFavorite, toggleFavorite }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "2rem", borderRadius: "10px",}}>

    <div className="flex justify-center items-center h-screen">
      <div className="border border-gray-300 p-6 rounded-xl text center max-w-xs shadow-lg">

      <img
        src={book.img}
        alt={book.title}
        className="100pxw-full"
        />
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      
      <button onClick={toggleFavorite} style={{ marginRight: "1rem" }}>
        {isFavorite ? "★ Unfavorite" : "☆ Favorite"}
      </button>
      
      {/* Added margin between Request Book and Order Now */}
      <button style={{ marginRight: "1rem" }}>Request Book</button>
      <button style={{ background: "#2563eb", color: "#fff", padding: "0.5rem 1rem", borderRadius: "5px" }}>
        Order Now
      </button>
    </div>
  </div>
</div>
  );
}
