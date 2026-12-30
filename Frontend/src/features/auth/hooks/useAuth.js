import { useContext } from "react"
import { AuthContext } from "../auth.context"
import { login, register, logout } from "../services/auth.api"

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }

    const { user, setUser, loading, setLoading, error, setError } = context

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        setError("")
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return { ok: true, user: data.user }
        } catch (err) {
            const message = err?.message || "Invalid email or password"
            setError(message)
            return { ok: false, error: message }
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        setError("")
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return { ok: true, user: data.user }
        } catch (err) {
            const message = err?.message || "Registration failed"
            setError(message)
            return { ok: false, error: message }
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        setError("")
        try {
            await logout()
        } catch (err) {
            console.error(err)
        } finally {
            setUser(null)
            setLoading(false)
        }
    }

    return { user, loading, error, setError, handleRegister, handleLogin, handleLogout }
}
