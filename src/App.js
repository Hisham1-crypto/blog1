import React from "react";
import Home from "./Home/Home";
import { MDBBtn, MDBContainer } from "mdb-react-ui-kit";
import "mdb-react-ui-kit/dist/css/mdb.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Projects from "./Projects/Projects";
import LoadPage from "./LoadingPage/LoadPage";

const App = () => {
  return (
    <BrowserRouter>
      <LoadPage />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
