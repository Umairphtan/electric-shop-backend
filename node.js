const express = require('express')
const app = express()
const port = 5000
const db = require("./connect")
const cors = require("cors")
const userRoutes = require("../backend/routes/user")
const productRoutes = require("../backend/routes/product")

db()

// frontend to backend respones midleware?
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}));
app.use(express.json());

// user routes?
app.use("/apii/v1/auth", userRoutes)

// product 
app.use("/api/v1/product", productRoutes);




app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
