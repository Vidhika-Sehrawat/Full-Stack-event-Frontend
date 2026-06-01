import { createContext,useState } from "react";


export const InterviewContext = createContext()

export const InterviewProvider = ({ children }) => {
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [reports, setReports] = useState([])

    const getReportById = async (id) => {
        setLoading(true)
        try {
            const response = await fetch(`https://full-stack-event-p4lo.onrender.com/interview/get/${id}`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } // Agar token use kar rahe ho
            })
            const data = await response.json()
            setReport(data.interviewReport) // Backend se jo object aa raha hai wo set karo
        } catch (error) {
            console.error("Error fetching report:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <InterviewContext.Provider value={{ loading, setLoading, report, setReport, reports, setReports, getReportById }}>
            {children}
        </InterviewContext.Provider>
    )
}