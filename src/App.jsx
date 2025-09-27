import { useState } from "react";
import viteLogo from "/vite.svg";
import "./App.css";
import ListCustomerComponent from "./components/ListCustomerComponent";
import HeaderComponent from "./components/HeaderComponent";
import FooterComponent from "./components/FooterComponent";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomerComponent from "./components/CustomerComponent";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          <Route path="/" element={<ListCustomerComponent />}></Route>
          <Route path="/customers" element={<ListCustomerComponent />}></Route>
          <Route path="/add-customer" element={<CustomerComponent />}></Route>
          <Route
            path="/edit-customer/:id"
            element={<CustomerComponent />}
          ></Route>
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  );
}

export default App;
