import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { showLoader, hideLoader } from "../store/loaderSlice";

export default function Protected({ children, authentication = true }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
 
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    dispatch(showLoader());
    if (authentication && authStatus !== authentication) {
      navigate("/login");
    } else if (!authentication && authStatus !== authentication) {
      navigate("/");
    }
    dispatch(hideLoader());
  }, [authStatus, navigate, authentication]);

  return <>{children}</>;
}
