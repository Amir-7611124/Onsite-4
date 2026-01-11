import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./App.css"
import ProductProvider from "./components/ProductContext.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProductProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
    </ProductProvider>
  </StrictMode>
);
