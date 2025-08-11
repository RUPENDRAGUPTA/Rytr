import { asyncHandler } from "../utils/asyncHandler.js";
import { Article } from "../models/article.model.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { generateArticleWithPrompt } from "../utils/cohereService.js"


const postArticle = asyncHandler(async (req, res) => {
    const { title, content, status } = req.body;
    if ([title, content, status].some((field) => field.trim() === "")) {
        throw new ApiError(400, "All fields required");
    }

    const featuredImageLocalPath = req.files?.featuredImage?.[0]?.path;
    if (!featuredImageLocalPath) {
        throw new ApiError(400, "Feature image required");
    }

    const uploadedImg = await uploadOnCloudinary(featuredImageLocalPath);
    if (!uploadedImg) {
        throw new ApiError(400, "Upload to Cloudinary failed")
    }

    const article = await Article.create({
        title,
        content,
        status,
        featuredImage: uploadedImg.url,
        userId: req.user._id
    })

    if (!article) {
        throw new ApiError(500, "Somthing went wrong while posting article");
    }

    return res.status(201).json(new ApiResponse(200, article, "Article post successfully"));

});

const getArticlePostById = asyncHandler(async (req, res) => {
    const articlePost = await Article.findById(req.params.id);
    return res.status(200).json(new ApiResponse(200, articlePost, "Article fetched successfully"));
})

const deleteArticlePostById = asyncHandler(async (req, res) => {
    const articlePost = await Article.findById(req.params.id);
    if (!articlePost) {
        throw new ApiError(400, "Somthing went wrong anrticle not deleted");
    }
    await articlePost.deleteOne();

    return res.status(200).json(new ApiResponse(200, "Article deleted  successfully"));
})

const getAllActiveArticlepost = asyncHandler(async (req, res) => {
    const posts = await Article.find({ status: "active" }).sort({ createdAt: -1 })
    return res.status(200).json(new ApiResponse(200, posts, "All post fetched successfully"));
})

const updateArticlePostById = asyncHandler(async (req, res) => {
    try {

        const { title, content, status } = req.body;
        if ([title, content, status].some((field) => field?.trim() === "")) {
            throw new ApiError(400, "All fields are required");
        }

        const featuredImageLocalPath = req.files?.featuredImage?.[0]?.path;
        const article = await Article.findById(req.params.id);
        if (!article) {
            throw new ApiError(404, "Article not found");
        }
        if (featuredImageLocalPath) {
            const uploadedImg = await uploadOnCloudinary(featuredImageLocalPath);
            if (!uploadedImg) {
                throw new ApiError(400, "Upload to Cloudinary failed")
            }
            article.featuredImage = uploadedImg.url;
        }
        article.title = title;
        article.content = content;
        article.status = status;

        await article.save();
        return res.status(200).json(new ApiResponse(200, article, "Article update successfully"))
    } catch (error) {
        throw new ApiError(500, error?.message || "Failed updating article post")
    }
})

const generateArticleFromPrompt = asyncHandler(async (req, res) => {
    const { prompt } = req.body;

    if (!prompt || prompt.trim() === '') {
        throw new ApiError(400, 'Prompt is required');
    }

    const article = await generateArticleWithPrompt(prompt);

    if (!article) {
        throw new ApiError(500, 'Article generation failed');
    }

    return res.status(200).json(new ApiResponse(200, article, 'Generated successfully'));
});

export {
    postArticle,
    getArticlePostById,
    deleteArticlePostById,
    getAllActiveArticlepost,
    updateArticlePostById,
    generateArticleFromPrompt
}