import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import ErrorBanner from "../../../components/ErrorBanner";
import useInterview from "../hooks/useInterview";
import "../style/home.scss";

const LogoutIcon = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
);

const formatReportDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

const Home = () => {
    const {
        user,
        loading: authLoading,
        error: authError,
        clearError: clearAuthError,
        handleLogout,
    } = useAuth();
    const {
        loading,
        error: interviewError,
        setError: setInterviewError,
        clearError: clearInterviewError,
        reports,
        generateReport,
    } = useInterview();
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setselfDescription] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const resumeInputRef = useRef();

    const navigate = useNavigate();

    const recentReports = Array.isArray(reports) ? reports : [];
    const pageError = authError || interviewError;

    const dismissPageError = () => {
        if (authError) clearAuthError();
        if (interviewError) clearInterviewError();
    };

    const onLogout = async () => {
        setIsLoggingOut(true);
        try {
            const ok = await handleLogout();
            if (ok) {
                navigate("/login");
            }
        } finally {
            setIsLoggingOut(false);
        }
    };

    const handleGenerateReport = async (e) => {
        e.preventDefault();
        const resumeFile = resumeInputRef.current?.files?.[0];

        if (!jobDescription.trim()) {
            setInterviewError("Please enter a job description before generating a report.");
            return;
        }

        if (!resumeFile) {
            setInterviewError("Please upload your resume in PDF format.");
            return;
        }

        setIsGenerating(true);
        try {
            const data = await generateReport({
                jobDescription,
                selfDescription,
                resumeFile,
            });

            if (!data?._id) return;
            navigate(`/interview/${data._id}`);
        } finally {
            setIsGenerating(false);
        }
    };

    if (isGenerating) {
        return (
            <main className="home home--loading">
                <h1>Generating your interview report...</h1>
            </main>
        );
    }

    return (
        <main className="home">
            <header className="home__topbar">
                <div className="home__brand">
                    <h1>Interview Plan &amp; Resume Generator</h1>
                    {user?.username && (
                        <p className="home__user">
                            Signed in as <strong>{user.username}</strong>
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    className="logout-btn"
                    onClick={onLogout}
                    disabled={isLoggingOut || authLoading}
                >
                    <LogoutIcon />
                    <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
                </button>
            </header>

            <ErrorBanner
                message={pageError}
                onDismiss={dismissPageError}
                className="home__error"
            />

            <form className="interview-card" onSubmit={handleGenerateReport}>
                <div className="left">
                    <div className="input-group" style={{ flex: 1 }}>
                        <label htmlFor="jobDescription">Job Description</label>
                        <textarea
                            name="jobDescription"
                            id="jobDescription"
                            placeholder="Enter job description..."
                            value={jobDescription}
                            onChange={(e) => {
                                if (interviewError) clearInterviewError();
                                setJobDescription(e.target.value);
                            }}
                        />
                    </div>
                </div>

                <div className="right">
                    <div className="input-group">
                        <p>(use Resume and Self Declaration together for best results)</p>
                        <label htmlFor="resume">Upload Resume</label>
                        <input
                            ref={resumeInputRef}
                            type="file"
                            name="resume"
                            id="resume"
                            accept=".pdf"
                            onChange={() => {
                                if (interviewError) clearInterviewError();
                            }}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="selfDescription">Self Description</label>
                        <textarea
                            name="selfDescription"
                            id="selfDescription"
                            placeholder="Describe yourself"
                            value={selfDescription}
                            onChange={(e) => setselfDescription(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="generate-btn">
                        Generate Interview Report
                    </button>
                </div>
            </form>

            <section className="recent-reports" aria-labelledby="recent-reports-heading">
                <div className="recent-reports__header">
                    <h2 id="recent-reports-heading">My Recent Interview Plans</h2>
                    <span className="recent-reports__count">
                        {recentReports.length}
                    </span>
                </div>

                {loading && recentReports.length === 0 ? (
                    <p className="recent-reports__status">Loading recent reports...</p>
                ) : recentReports.length === 0 ? (
                    <p className="recent-reports__status">
                        No interview reports yet. Generate your first report above.
                    </p>
                ) : (
                    <ul className="recent-reports__grid">
                        {recentReports.map((item) => {
                            const formattedDate = formatReportDate(item.createdAt);
                            return (
                                <li key={item._id}>
                                    <Link
                                        to={`/interview/${item._id}`}
                                        className="report-card"
                                    >
                                        <div className="report-card__top">
                                            <h3 className="report-card__title">
                                                {item.title || "Untitled Interview Report"}
                                            </h3>
                                            {typeof item.matchScore === "number" && (
                                                <span className="report-card__score">
                                                    {item.matchScore}%
                                                </span>
                                            )}
                                        </div>

                                        <div className="report-card__meta">
                                            {formattedDate && (
                                                <span>Generated on {formattedDate}</span>
                                            )}
                                            <span className="report-card__cta">
                                                View report →
                                            </span>
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </section>
        </main>
    );
};

export default Home;