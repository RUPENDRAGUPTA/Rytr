import { Router } from "express";
import { postArticle, getArticlePostById, deleteArticlePostById, getAllActiveArticlepost, updateArticlePostById, generateArticleFromPrompt } from "../controllers/article.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();
router.route("/post-article").post(verifyJWT, upload.fields([{ name: "featuredImage", maxCount: 1 }]), postArticle);
router.route("/generate-articale").post(verifyJWT, generateArticleFromPrompt)
router.route("/post-list").get(verifyJWT, getAllActiveArticlepost);
router.route("/:id").put(verifyJWT, upload.fields([{ name: "featuredImage", maxCount: 1 }]), updateArticlePostById);
router.route("/:id").get(verifyJWT, getArticlePostById);
router.route("/:id").delete(verifyJWT, deleteArticlePostById)
export default router