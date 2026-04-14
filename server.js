import "dotenv/config"
import express from "express"

const app =express()

const PORT = process.env.PORT || 3000



app.use(express.json());
app.use(express.urlencoded({ extended:false}))

app.get("/", (req, res)=>{
    return res.send("Hii this is Node")
})

//! Router File
import routes from "./routes/index.js"
app.use(routes);


app.listen(PORT , ()=>{
    console.log(`Server Started on PORT ${PORT}`)
})