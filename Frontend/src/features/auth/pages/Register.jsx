import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router"
import "../auth.form.scss"
import { useAuth } from "../hooks/useAuth"

const Register = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { loading, user, error, setError, handleRegister } = useAuth()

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
        if (!username.trim() || !email.trim() || !password) {
            setError("Please fill in username, email, and password.")
            return
        }
        const result = await handleRegister({ username, email, password })
        if (result.ok) {
            navigate("/")
        }
    }

    return (
        <main>
            <div className="form-container">
                <h1>Register</h1>

                {error && <div className="form-error" role="alert">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Enter username"
                            autoComplete="username"
                            required
                        />
                    </div>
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
                            placeholder="Enter password (min 4 characters)"
                            autoComplete="new-password"
                            minLength={4}
                            required
                        />
                    </div>

                    <button className="button primary-button" disabled={loading}>
                        {loading ? "Creating account..." : "Register"}
                    </button>
                </form>

                <p>Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </main>
    )
}

export default Register
