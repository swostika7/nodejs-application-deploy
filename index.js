
import express from 'express'
import session from 'express-session'

const app = express()
const PORT = process.env.PORT ?? 8080

// Login credentials
const USERNAME = process.env.LOGIN_USERNAME || 'admin'
const PASSWORD = process.env.LOGIN_PASSWORD || 'Admin@12345'

// Middleware
app.use(express.urlencoded({ extended: true }))

app.use(session({
    secret: process.env.SESSION_SECRET || 'change-this-to-a-long-random-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 30 * 60 * 1000
    }
}))

// Login page
app.get('/', (req, res) => {
    if (req.session.loggedIn) {
        return res.redirect('/dashboard')
    }

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Login</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
                body {
                    font-family: Arial;
                    background: #f1f5f9;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                }
                .login {
                    background: white;
                    padding: 35px;
                    border-radius: 12px;
                    width: 320px;
                    box-shadow: 0 4px 15px #0002;
                }
                input, button {
                    width: 100%;
                    padding: 12px;
                    margin-top: 15px;
                    box-sizing: border-box;
                    border-radius: 6px;
                }
                input { border: 1px solid #ccc; }
                button {
                    background: #2563eb;
                    color: white;
                    border: none;
                    cursor: pointer;
                }
                .error { color: red; }
            </style>
        </head>
        <body>
            <div class="login">
                <h2>Welcome Back</h2>
                <p>Login to your account</p>

                ${req.query.error ? '<p class="error">Invalid username or password!</p>' : ''}

                <form method="POST" action="/login">
                    <input name="username" placeholder="Username" required>
                    <input name="password" type="password" placeholder="Password" required>
                    <button type="submit">Login</button>
                </form>
            </div>
        </body>
        </html>
    `)
})

// Login authentication
app.post('/login', (req, res) => {
    const { username, password } = req.body

    if (username === USERNAME && password === PASSWORD) {
        req.session.regenerate((err) => {
            if (err) return res.status(500).send('Session error')

            req.session.loggedIn = true
            res.redirect('/dashboard')
        })
    } else {
        res.redirect('/?error=1')
    }
})

// Protected dashboard
app.get('/dashboard', (req, res) => {
    if (!req.session.loggedIn) {
        return res.redirect('/')
    }

    res.send(`
        <html>
        <head>
            <title>Dashboard</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
                body {
                    font-family: Arial;
                    background: #f1f5f9;
                    text-align: center;
                    padding: 80px 20px;
                }
                .box {
                    background: white;
                    padding: 40px;
                    border-radius: 12px;
                    max-width: 500px;
                    margin: auto;
                }
                button {
                    background: #dc2626;
                    color: white;
                    border: none;
                    padding: 12px 25px;
                    border-radius: 6px;
                    cursor: pointer;
                }
            </style>
        </head>
        <body>
            <div class="box">
                <h1>Welcome to Dashboard!</h1>
                <p>You have successfully logged in.</p>
                <h3>Node.js Application</h3>
                <form action="/logout" method="POST">
                    <button type="submit">Logout</button>
                </form>
            </div>
        </body>
        </html>
    `)
})

// Logout
app.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/')
    })
})

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`)
})
