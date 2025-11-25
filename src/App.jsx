import React, { useCallback, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Form from "./Components/Form";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Thank from "./Components/thank";

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/thankyou" element={<Thank />} />
      </Routes>
      </BrowserRouter>
    
    </>
  );
}

export default App;