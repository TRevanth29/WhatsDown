import React from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap-utilities.min.css";
import "../css/base.css";
import "../practice/practice.css";
import "./landing.css";
import LandingPage from "./LandingPage.jsx";

// ===== 1. SHOW THE LANDING PAGE =====

// Draw the React page inside the empty element in index.html.
createRoot(document.getElementById("root")).render(<LandingPage />);
