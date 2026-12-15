import React from "react";
import ReactDOM from "react-dom/client";
import BloodConnectApp from "./BloodConnectApp";
import DonorRegistration from "./Components/DonorRegistration";
import { store } from "./BloodConnectStore";
import {Provider} from "react-redux";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store = {store}>
  <React.StrictMode>
    <BloodConnectApp />
  </React.StrictMode>
  </Provider>
);
