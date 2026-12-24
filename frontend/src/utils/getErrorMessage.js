export const getErrorMessage = (err, fallback = "Something went wrong. Please try again.") => {
    const data = err?.response?.data;

    if (typeof data?.message === "string" && data.message.trim()) {
        return data.message;
    }

    if (typeof data?.error === "string" && data.error.trim()) {
        return data.error;
    }

    if (typeof data === "string" && data.trim()) {
        return data;
    }

    if (err?.code === "ERR_NETWORK" || err?.message === "Network Error") {
        return "Unable to reach the server. Please check your connection and try again.";
    }

    if (typeof err?.message === "string" && err.message.trim()) {
        return err.message;
    }

    return fallback;
};
