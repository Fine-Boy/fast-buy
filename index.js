import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"

dotenv.config()

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 3000

const start = async() => {
    await mongoose.connect(process.env.MONGODB_URI)
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
  })
}
  start()