import React, { useState } from "react";
import Navbar from "./component/Navbar";
import BookList from "./component/BookList";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="w-full min-h-screen bg-gray-900 p-4">
      <Navbar setSearch={setSearch} />
      <BookList search={search} />
    </div>
  );
}
