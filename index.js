const express = require("express")
const cors = require("cors")
const nodemailer = require("nodemailer");
const mongoose = require("mongoose")
require("dotenv").config();


const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("connected to DB"))
    .catch((err) => console.log("MongoDB connection failed:", err.message));


const credentials = mongoose.model("credentials", {}, "bulkmail")


// Create a test account or replace with real credentials.


app.post("/user", function (req, res) {
    var masg = req.body.masg
    var emailList = req.body.emailList

    credentials.find().then(function (data) {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            }

        });

        new Promise(async function (resolve, reject) {
            try {

                for (let i = 0; i < emailList.length; i++) {

                    await transporter.sendMail(
                        {
                            from: "arunram1074@gmail.com",
                            to: emailList[i],
                            subject: "A message from bulk mail app",
                            text: masg
                        },

                    )
                    console.log("email sent to " + emailList[i])
                }
                resolve("success");
            }
            catch (error) {
                reject("fail")
            }

        }).then(function () {
            res.send(true)
        }).catch(function () {
            res.send(false)
        })

    }).catch(function () {
        console.log("failed fetching")
    })




})

app.listen(5000, function () {
    console.log("server started......");
})

