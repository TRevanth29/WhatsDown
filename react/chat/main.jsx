import React from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap-utilities.min.css";
import "../css/base.css";
import "./chat.css";
import ChatPage from "./ChatPage.jsx";

// ===== 1. SHOW THE CHAT PAGE =====

// Draw the React page inside the empty element in chat.html.
createRoot(document.getElementById("root")).render(<ChatPage />);
 