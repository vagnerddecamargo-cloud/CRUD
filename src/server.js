const express = require("express")

const app = express()

app. get("/", (request, response) => {
     response.send("Biblioteca Municipal!")
})

app.get("/users", (req, res) =>  {
    return res.json([
        {
            id: 1,
            title: "O Principe",
            author: "Nicolas Makiavel"

        }
    ])
})

app.listen(3000, ()  => {
    console.log("Servidor rodando em http://localhost:3000")
})



    