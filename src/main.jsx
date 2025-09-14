import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import './styles.css';
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./store/auth/auth"; 
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("No element with id 'root' found in index.html");
}

const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
