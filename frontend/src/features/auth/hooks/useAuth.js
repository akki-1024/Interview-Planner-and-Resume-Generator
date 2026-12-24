import { useCallback, useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, logout, register } from "../services/auth.api";
import { getErrorMessage } from "../../../utils/getErrorMessage";

export const useAuth = () => {

    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading, error, setError } = context;

    const clearError = useCallback(() => {
        setError(null);
    }, [setError]);

    const handleLogin = async ({ email, password }) => {
        setError(null);
        setLoading(true);
        try {
            const data = await login({ email, password });
            setUser(data.user);
            return true;
        } catch (err) {
            setError(getErrorMessage(err, "Unable to log in. Please try again."));
            return false;
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setError(null);
        setLoading(true);
        try {
            const data = await register({ username, email, password });
            setUser(data.user);
            return true;
        } catch (err) {
            setError(getErrorMessage(err, "Unable to create account. Please try again."));
            return false;
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setError(null);
        setLoading(true);
        try {
            await logout();
            setUser(null);
            return true;
        } catch (err) {
            setError(getErrorMessage(err, "Unable to log out. Please try again."));
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        error,
        setError,
        clearError,
        handleRegister,
        handleLogin,
        handleLogout
    };
}