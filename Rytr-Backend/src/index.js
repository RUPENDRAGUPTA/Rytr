import dotenv from "dotenv";
import connectDb from "./db/index.js";
import {app} from "./app.js"
dotenv.config({path:'./.env'});
connectDb()
.then(() => {
    app.listen(process.env.PORT || 8200, () =>{
        console.log(`Server is running at port : ${process.env.PORT}`);
        process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
    })
}).catch((err) => {
    console.log("MONGO db connection failed !!", err);
})