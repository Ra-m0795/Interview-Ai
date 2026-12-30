import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router"
import "../auth.form.scss"
import { useAuth } from "../hooks/useAuth"

const Login = () => {
    const { loading, user, error, setError, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    useEffect(() => {
        setError("")
    }, [setError])

    useEffect(() => {
        if (!loading && user) {
            navigate("/", { replace: true })
        }
    }, [loading, user, navigate])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!email.trim() || !password) {
            setError("Please enter your email and password.")
            return
        }
        const result = await handleLogin({ email, password })
        if (result.ok) {
            navigate("/")
        }
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>

                {error && <div className="form-error" role="alert">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                            autoComplete="email"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter password"
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <button className="button primary-button" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p>Don't have an account? <Link to="/register">Register</Link></p>
            </div>
        </main>
    )
}

export default Login
