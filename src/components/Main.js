import React, { useReducer } from "react";
import BookingForm from "./BookingForm";   // ✅ IMPORT
import { fetchAPI } from "../api";
import "../App.css";

// ✅ initialize times
export const initializeTimes = () => {
  return fetchAPI(new Date());
};

// ✅ update times
export const updateTimes = (state, action) => {
  return fetchAPI(new Date(action.date));
};

function Main() {

  // ✅ STATE (this was missing / wrong)
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <img src="/logo.png" alt="Logo" className="nav-logo" />

        <nav>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/">About</a></li>
            <li><a href="/">Menu</a></li>
            <li><a href="/">Reservations</a></li>
            <li><a href="/">Order Online</a></li>
            <li><a href="/">Login</a></li>
          </ul>
        </nav>
      </header>

      {/* MAIN */}
      <main className="container">
        <h1 className="title">Little Lemon</h1>
        <h2 className="subtitle">Reserve a Table</h2>

        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
        />
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Little Lemon</p>
      </footer>
    </>
  );
}

export default Main;   // ✅ VERY IMPORTANT