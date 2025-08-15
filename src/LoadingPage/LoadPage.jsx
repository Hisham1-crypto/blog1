import React, { useEffect, useState } from "react";
import { HashLoader } from "react-spinners";
import Home from "../Home/Home";
import "./load.css";
import NavBar from "../NavBar/NavBar";
import App from "../App";
const LoadPage = () => {
  const [loading, setloading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setloading(false);
    }, 2000);
  });
  return (
    <div>
      {loading ? (
        <div className="loader">
          <HashLoader color={"#00e6b8"} />
        </div>
      ) : (
        <NavBar />
      )}
    </div>
  );
};

export default LoadPage;
