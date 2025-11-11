import React from "react";
import Navbar from "./Navbar";
import SearchBox from "./SearchBox";
import "./Searchbox.css"; // IMPORTANT: exact filename and path

export default function App() {
  return (
    <>
      <Navbar />
      <main className="app-container">
        <SearchBox />
      </main>
    </>
  );
}
