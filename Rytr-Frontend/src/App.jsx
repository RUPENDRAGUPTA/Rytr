import "./App.css";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "./store/authSlice";
import authService from "./services/authService.js";
import { Outlet } from "react-router-dom";

import Footer from "./components/Footer/Footer.jsx";
import Header from "./components/Header/Header.jsx";
import Loader from "./components/Loader.jsx";

function App() {
  const loading = useSelector((state) => state.loader.loading);

  const dispatch = useDispatch();
  useEffect(() => {
    const token = JSON.parse(localStorage?.getItem("accessToken"))
    if (token) {
      const userData = JSON.parse(localStorage?.getItem("userData"));
      if (userData) {
        dispatch(login({ userData }));
      } else {
        dispatch(logout());
      }
    } else {
      dispatch(logout());
    }
  }, []);
  return (
    <>
      <div className="min-h-screen flex flex-wrap content-between bg-orange-50">
        <div className="w-full block">
          <Header />
          <main>
          {loading && <Loader />}
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
