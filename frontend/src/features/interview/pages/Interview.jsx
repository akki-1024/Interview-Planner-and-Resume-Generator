import { useState } from "react";
import { Link, useParams } from "react-router";
import ErrorBanner from "../../../components/ErrorBanner";
import "../style/interview.scss";
import useInterview from "../hooks/useInterview";

const NAV_ITEMS = [
    { id: "technical", label: "Technical Questions" },
    { id: "behavioral", label: "Behavioral Questions" },
    { id: "roadmap", label: "Road Map" },
    { id: "inputs", label: "Job & Profile" },
];

const getScoreMeta = (score) => {
    if (score >= 80) {
        return { tone: "high", label: "Strong match for this role" };
    }
    if (score >= 60) {
        return { tone: "medium", label: "Good match for this role" };
    }
    return { tone: "low", label: "Needs targeted preparation" };
};

const ChevronIcon = () => (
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
        <polyline points="6 9 12 15 18 9" />
    </svg>
);

const NavIcon = ({ id }) => {
    if (id === "technical") {
        return (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        );
    }
    if (id === "behavioral") {
        return (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        );
    }
    if (id === "roadmap") {
        return (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                <line x1="9" y1="3" x2="9" y2="18" />
                <line x1="15" y1="6" x2="15" y2="21" />
            </svg>
        );
    }
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
    );
};

const QuestionCard = ({ item, index, isOpen, onToggle }) => (
    <article className={`q-card ${isOpen ? "q-card--open" : ""}`}>
        <button
            type="button"
            className="q-card__header"
            onClick={onToggle}
            aria-expanded={isOpen}
        >
            <span className="q-card__index">Q{index + 1}</span>
            <p className="q-card__question">{item.question}</p>
            <span className="q-card__chevron">
                <ChevronIcon />
            </span>
        </button>

        {isOpen && (
            <div className="q-card__body">
                <div className="q-card__section">
                    <span className="q-card__tag q-card__tag--intention">Intention</span>
                    <p>{item.intention}</p>
                </div>
                <div className="q-card__section">
                    <span className="q-card__tag q-card__tag--answer">Model Answer</span>
                    <p>{item.answer}</p>
                </div>
            </div>
        )}
    </article>
);

const MatchScoreRing = ({ score }) => {
    const clampedScore = Math.max(0, Math.min(100, Number(score) || 0));
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference - (clampedScore / 100) * circumference;
    const meta = getScoreMeta(clampedScore);

    return (
        <div className={`score-widget score-widget--${meta.tone}`}>
            <div className="score-ring">
                <svg viewBox="0 0 128 128" aria-label={`Match score ${clampedScore} percent`}>
                    <circle className="score-ring__track" cx="64" cy="64" r={radius} />
                    <circle
                        className="score-ring__progress"
                        cx="64"
                        cy="64"
                        r={radius}
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                    />
                </svg>
                <div className="score-ring__value">
                    <strong>{clampedScore}</strong>
                    <span>%</span>
                </div>
            </div>
            <p className="score-widget__label">{meta.label}</p>
        </div>
    );
};

const Interview = () => {
    const [activeNav, setActiveNav] = useState("technical");
    const [openQuestions, setOpenQuestions] = useState({
        "technical-0": true,
        "behavioral-0": true,
    });
    const [completedTasks, setCompletedTasks] = useState({});

    const { interviewId } = useParams();

    const { loading, error, clearError, report, generatePdfResume } = useInterview();

    // useEffect(()=>{
    //     if(interviewId)
    //         getReportById({interviewId});
    // }, [interviewId]);

    const {
        jobDescription = "",
        resume = "",
        selfDescription = "",
        matchScore = 0,
        technicalQuestions = [],
        behavioralQuestions = [],
        skillGaps = [],
        preparationPlan = [],
    } = report || {};

    const totalTasks = preparationPlan.reduce(
        (sum, day) => sum + (day.tasks?.length || 0),
        0
    );
    const doneTasks = Object.values(completedTasks).filter(Boolean).length;

    const getNavCount = (id) => {
        if (id === "technical") return technicalQuestions.length;
        if (id === "behavioral") return behavioralQuestions.length;
        if (id === "roadmap") return `${preparationPlan.length}d`;
        return null;
    };

    const toggleQuestion = (section, index) => {
        const key = `${section}-${index}`;
        setOpenQuestions((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const setAllQuestions = (section, items, open) => {
        setOpenQuestions((prev) => {
            const next = { ...prev };
            items.forEach((_, index) => {
                next[`${section}-${index}`] = open;
            });
            return next;
        });
    };

    const toggleTask = (day, taskIndex) => {
        const key = `${day}-${taskIndex}`;
        setCompletedTasks((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const renderQuestionsSection = (sectionKey, title, subtitle, items) => {
        const allOpen =
            items.length > 0 &&
            items.every((_, idx) => Boolean(openQuestions[`${sectionKey}-${idx}`]));

        return (
            <section className="interview-section">
                <header className="section-header">
                    <div>
                        <div className="section-header__title-row">
                            <h1>{title}</h1>
                            <span className="count-pill">{items.length}</span>
                        </div>
                        <p className="section-header__subtitle">{subtitle}</p>
                    </div>

                    {items.length > 0 && (
                        <button
                            type="button"
                            className="ghost-btn"
                            onClick={() => setAllQuestions(sectionKey, items, !allOpen)}
                        >
                            {allOpen ? "Collapse all" : "Expand all"}
                        </button>
                    )}
                </header>

                <div className="q-list">
                    {items.map((item, index) => (
                        <QuestionCard
                            key={`${sectionKey}-${index}`}
                            item={item}
                            index={index}
                            isOpen={Boolean(openQuestions[`${sectionKey}-${index}`])}
                            onToggle={() => toggleQuestion(sectionKey, index)}
                        />
                    ))}
                    {items.length === 0 && (
                        <p className="empty-state">No questions generated yet.</p>
                    )}
                </div>
            </section>
        );
    };

    const renderRoadmapSection = () => {
        const progressPercent =
            totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

        return (
            <section className="interview-section">
                <header className="section-header">
                    <div>
                        <div className="section-header__title-row">
                            <h1>Preparation Road Map</h1>
                            <span className="count-pill">{preparationPlan.length} Days</span>
                        </div>
                        <p className="section-header__subtitle">
                            Track your daily prep checklist leading up to the interview.
                        </p>
                    </div>

                    {totalTasks > 0 && (
                        <div className="roadmap-progress">
                            <span>
                                {doneTasks}/{totalTasks} tasks done
                            </span>
                            <div className="roadmap-progress__bar">
                                <div style={{ width: `${progressPercent}%` }} />
                            </div>
                        </div>
                    )}
                </header>

                <div className="roadmap-list">
                    {preparationPlan.map((dayPlan) => (
                        <article className="day-card" key={dayPlan.day}>
                            <div className="day-card__marker">
                                <span>Day {String(dayPlan.day).padStart(2, "0")}</span>
                            </div>
                            <div className="day-card__content">
                                <h2>{dayPlan.focus}</h2>
                                <ul className="task-list">
                                    {(dayPlan.tasks || []).map((task, taskIdx) => {
                                        const key = `${dayPlan.day}-${taskIdx}`;
                                        const isDone = Boolean(completedTasks[key]);
                                        return (
                                            <li key={key}>
                                                <label
                                                    className={`task-item ${
                                                        isDone ? "task-item--done" : ""
                                                    }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isDone}
                                                        onChange={() => toggleTask(dayPlan.day, taskIdx)}
                                                    />
                                                    <span>{task}</span>
                                                </label>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        );
    };

    const renderInputsSection = () => (
        <section className="interview-section">
            <header className="section-header">
                <div>
                    <div className="section-header__title-row">
                        <h1>Job &amp; Candidate Profile</h1>
                    </div>
                    <p className="section-header__subtitle">
                        Reference inputs used to generate this interview report.
                    </p>
                </div>
            </header>

            <div className="inputs-grid">
                <article className="input-panel">
                    <h2>Self Description</h2>
                    <p className="input-panel__text">
                        {selfDescription || "No self description provided."}
                    </p>
                </article>

                <article className="input-panel">
                    <h2>Job Description</h2>
                    <div className="input-panel__scroll">
                        <pre className="input-panel__pre">
                            {jobDescription.replace(/\r\n/g, "\n") ||
                                "No job description provided."}
                        </pre>
                    </div>
                </article>

                <article className="input-panel">
                    <h2>Parsed Resume</h2>
                    <div className="input-panel__scroll">
                        <pre className="input-panel__pre input-panel__pre--mono">
                            {resume || "No resume text available."}
                        </pre>
                    </div>
                </article>
            </div>
        </section>
    );

    return (
        <div className="interview-page">
            <div className="interview-layout">
                {/* Left Navigation */}
                <aside className="interview-nav">
                    <div className="interview-nav__top">
                        <Link to="/" className="back-link">
                            <span aria-hidden="true">←</span> New Report
                        </Link>
                        <p className="interview-nav__eyebrow">Interview Report</p>
                    </div>

                    <nav className="interview-nav__list" aria-label="Report sections">
                        {NAV_ITEMS.map((item) => {
                            const count = getNavCount(item.id);
                            const isActive = activeNav === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`nav-btn ${isActive ? "nav-btn--active" : ""}`}
                                    onClick={() => setActiveNav(item.id)}
                                >
                                    <span className="nav-btn__icon">
                                        <NavIcon id={item.id} />
                                    </span>
                                    <span className="nav-btn__label">{item.label}</span>
                                    {count !== null && (
                                        <span className="nav-btn__count">{count}</span>
                                    )}
                                </button>
                            );
                        })}

                    </nav>

                    <div className="interview-nav__footer">
                        <button
                            type="button"
                            className="generate-resume-btn"
                            disabled={loading}
                            onClick={() => generatePdfResume({ interviewId })}
                        >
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
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            <span>{loading ? "Generating..." : "Generate Resume"}</span>
                        </button>
                    </div>
                </aside>

                {/* Center Main Content */}
                <main className="interview-content">
                    <ErrorBanner
                        message={error}
                        onDismiss={clearError}
                        className="interview-content__error"
                    />

                    {activeNav === "technical" &&
                        renderQuestionsSection(
                            "technical",
                            "Technical Questions",
                            "Role-specific deep dives based on your resume and target stack.",
                            technicalQuestions
                        )}

                    {activeNav === "behavioral" &&
                        renderQuestionsSection(
                            "behavioral",
                            "Behavioral Questions",
                            "Questions focused on ownership, collaboration, and delivery.",
                            behavioralQuestions
                        )}

                    {activeNav === "roadmap" && renderRoadmapSection()}
                    {activeNav === "inputs" && renderInputsSection()}
                </main>

                {/* Right Sidebar */}
                <aside className="interview-sidebar">
                    <div className="sidebar-card">
                        <h3 className="sidebar-card__title">Match Score</h3>
                        <MatchScoreRing score={matchScore} />

                        <div className="mini-stats">
                            <div className="mini-stat">
                                <strong>{technicalQuestions.length}</strong>
                                <span>Technical</span>
                            </div>
                            <div className="mini-stat">
                                <strong>{behavioralQuestions.length}</strong>
                                <span>Behavioral</span>
                            </div>
                            <div className="mini-stat">
                                <strong>{preparationPlan.length}</strong>
                                <span>Days Plan</span>
                            </div>
                        </div>
                    </div>

                    <div className="sidebar-card">
                        <div className="sidebar-card__header">
                            <h3 className="sidebar-card__title">Skill Gaps</h3>
                            <span className="count-pill">{skillGaps.length}</span>
                        </div>

                        <div className="skill-gaps">
                            {skillGaps.map((gap, index) => {
                                const severity = (gap.severity || "low").toLowerCase();
                                return (
                                    <div
                                        key={`${gap.skill}-${index}`}
                                        className={`skill-gap-item skill-gap-item--${severity}`}
                                    >
                                        <span className="skill-gap-item__name">{gap.skill}</span>
                                        <span className="skill-gap-item__badge">{severity}</span>
                                    </div>
                                );
                            })}
                            {skillGaps.length === 0 && (
                                <p className="empty-state empty-state--compact">
                                    No major skill gaps detected.
                                </p>
                            )}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Interview;