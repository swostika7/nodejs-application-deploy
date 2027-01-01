import express from 'express'
const app = express()

const PORT = process.env.PORT ?? 8080
app.get('/', (req, res) => {
    res.send('Hello node js is running under the kubernetes server?? why its not showing ')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})