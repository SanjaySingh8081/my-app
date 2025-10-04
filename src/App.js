import React, { useState } from "react";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const toggleMode = () => {
    setDarkMode((prev) => !prev);
    if (!darkMode) {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "white";
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  };

  return (
    <>
      <Navbar title="TextUtils" about="AboutTextUtils" toggleMode={toggleMode} darkMode={darkMode} />
      <TextForm heading="Enter your text below" darkMode={darkMode} />
    </>
  );
}

export default App;
