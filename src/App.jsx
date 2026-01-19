import React from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      {/* HEADER */}
      <Header />

      {/* MAIN BODY (Hero + All Sections) */}
      <Hero />

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default App;
