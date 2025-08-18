
import express from "express";
import {createServer} from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { connectToSocket } from "./Controller/connectsocket.js";
import cors from "cors";
import  userRoutes from "./Routes/Userroutes.js";


const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port" , (process.env.PORT || 8000));

app.use(cors());
app.use(express.json({limit : "40kb"}));
app.use(express.urlencoded({limit:"40kb" , extended:"true"}));


app.use("/api/v1/users" , userRoutes);
//app.use("/api/v2/users" ,newUserRoutes );
const start = async() => {

    const connectiondb =  await mongoose.connect("mongodb+srv://shivshankarpradhan2004:ssp%402004@cluster1.ksnrgdz.mongodb.net/test?retryWrites=true&w=majority");
    console.log(`MONGO Connected DB Host : ${connectiondb.connection.host}`);
    server.listen(app.get("port"), () => {
        console.log("LISTENIN ON PORT 8000");
    });
}

start();