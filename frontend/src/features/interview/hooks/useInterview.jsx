import { useCallback, useContext, useEffect } from 'react';
import { InterviewContext } from '../interview.context';
import { generateInterviewReport, generateResumePdf, getAllInterviewReports, getInterviewReportById } from '../services/interview.api';
import { useParams } from 'react-router';
import { getErrorMessage } from '../../../utils/getErrorMessage';

const useInterview = () => {

    const context = useContext(InterviewContext);

    const { interviewId } = useParams();

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const { loading, setLoading, error, setError, report, setReport, reports, setReports } = context;

    const clearError = useCallback(() => {
        setError(null);
    }, [setError]);

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setError(null);
        setLoading(true);
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile });
            setReport(response.interviewReport);
            return response.interviewReport;
        } catch (err) {
            setError(getErrorMessage(err, "Failed to generate interview report. Please try again."));
            return null;
        } finally {
            setLoading(false);
        }
    };

    const getReportById = useCallback(async ({ interviewId: targetId }) => {
        setError(null);
        setLoading(true);
        try {
            const response = await getInterviewReportById({ interviewId: targetId });
            setReport(response.interviewReport);
            return response.interviewReport;
        } catch (err) {
            setError(getErrorMessage(err, "Failed to load interview report."));
            return null;
        } finally {
            setLoading(false);
        }
    }, [setError, setLoading, setReport]);

    const getReports = useCallback(async () => {
        setError(null);
        setLoading(true);
        try {
            const response = await getAllInterviewReports();
            setReports(response.interviewReports);
            return response.interviewReports;
        } catch (err) {
            setError(getErrorMessage(err, "Failed to load recent interview reports."));
            return null;
        } finally {
            setLoading(false);
        }
    }, [setError, setLoading, setReports]);

    const generatePdfResume = async ({ interviewId: targetId }) => {
        setError(null);
        setLoading(true);
        try {
            const response = await generateResumePdf({ interviewId: targetId });
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `resume_${targetId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            return true;
        } catch (err) {
            let message = getErrorMessage(err, "Failed to generate PDF resume.");
            if (err?.response?.data instanceof Blob) {
                try {
                    const text = await err.response.data.text();
                    const parsed = JSON.parse(text);
                    if (parsed?.message) message = parsed.message;
                } catch {
                    // ignore JSON parse errors on non-JSON blob responses
                }
            }
            setError(message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (interviewId)
            getReportById({ interviewId });
        else
            getReports();
    }, [interviewId, getReportById, getReports]);

    return {
        loading,
        error,
        setError,
        clearError,
        report,
        reports,
        generateReport,
        getReportById,
        getReports,
        generatePdfResume
    };
};

export default useInterview;