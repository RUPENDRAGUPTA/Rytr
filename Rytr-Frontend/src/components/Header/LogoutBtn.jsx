import React from "react";
import { useDispatch } from "react-redux";
import authService from "../../services/authService";
import { logout } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";
function LogoutBtn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logoutHandler = async () => {
    const logoutData = await authService.logout();
    if (logoutData?.data?.success) {
      localStorage.clear();
      dispatch(logout())
      navigate("/");
    }
  };
  return (
    <button
      onClick={logoutHandler}
      className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
