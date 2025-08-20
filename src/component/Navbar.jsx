import React from "react";
export default function Navbar({setSearch}){
    return(
        <nav style ={{background:"#333",padding:"1rem",color:"white"}}>
            <h1>Book-Exchange</h1>
          <input
        type="text"
        placeholder="Search books..."
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "0.5rem", marginLeft: "1rem" }}
      />
    </nav>
  );
}