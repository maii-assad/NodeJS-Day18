const express = require('express')
const session = require('express-session')
require('dotenv').config()
const cors = require('cors')
const authRouter = require('./router/authRouter')
const groupRouter = require('./router/groupRouter')
const postRouter = require('./router/postRouter')
const reelsRouter = require('./router/reelsRouter')

const app = express()
app.use(express.json())
app.use(cors())

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: false,
        maxAge: 1000 * 60,
        httpOnly: true
    }
}))

app.use('/auth', authRouter)
app.use('/group', groupRouter)
app.use('/post', postRouter)
app.use('/reels', reelsRouter)




app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})