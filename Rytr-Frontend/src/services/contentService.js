import api from "./api.js";

export class Service {
   
    constructor() {
    }

    async createPost(data) {
        try {
            return await api.post("/articles/post-article", data)
        } catch (error) {
            console.log("createPost :: error", error);
        }
    }

    async updatePost(slug, data) {
        try {
            return api.put(`/articles/${slug}`, data)

        } catch (error) {
            console.log("updatePost:: error", error);
        }

    }

    async deletePost(slug) {
        try {
            return await api.delete(`/articles/${slug}`)
        } catch (error) {
            console.log("deletePost:: error", error);
            return false
        }
    }

    async getPost(slug) {
        try {
            return await api.get(`/articles/${slug}`)
        } catch (error) {
            console.log("getPost:: error", error);
            return false;
        }
    }

    async getPosts() {
        try {
            return await api.get("/articles/post-list")
        } catch (error) {
            console.log("getPosts:: error", error);
            return false;
        }
    }

    async generateArticle(data) {
        try {
            return await api.post("/articles/generate-articale", data)
        } catch (error) {
            console.log("generateArticle :: error", error);
        }
    }



}

const service = new Service();

export default service;