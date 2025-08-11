import conf from "../conf/config.js";
import api from "./api.js";

export class AuthService {


    async createAccount(data) {
        console.log("baseApiUrl",conf.baseApiUrl)
        try {
            return await api.post('/users/register', data);
        } catch (error) {
            throw error;
        }

    }

    async login(data) {
        try {
            return await api.post("/users/login", data)
        } catch (error) {
            throw error
        }
    }

    async logout() {
        try {
            return await api.post("/users/logout",{});
        } catch (error) {
            console.log("logout :: error", error);
        }
    }

}

const authService = new AuthService();
export default authService