import { Router } from "express";
import { registerUser, loginUser, logoutUser, forgotPassword, getCurrentUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { refreshAccessToken } from "../controllers/user.controller.js";


const router = Router();
router.route("/register").post(registerUser)

router.route("/login").post(loginUser)
router.route("/forgot-password").post(forgotPassword);
// secure route
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/refresh-token").post(refreshAccessToken);
router.route("/:id").get(getCurrentUser)

export default router