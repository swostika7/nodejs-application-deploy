import express from 'express'
const app = express()

const PORT = process.env.PORT ?? 8080
app.get('/', (req, res) => {
    res.send('Hello World from the server : i had made a little bit changes.Is this working? Any one there?')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})