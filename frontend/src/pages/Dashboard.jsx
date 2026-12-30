
import { useNavigate } from "react-router-dom";
import BackendStatus from "../components/BackendStatus";
import {
  Files,
  FileCheck2,
  MessageSquare,
  TrendingUp,
  ArrowUpRight,
  UploadCloud,
  FileText,
  FileSpreadsheet,
  File
} from "lucide-react";

function Dashboard() {

  const navigate = useNavigate();
  
  const stats = [
    {
      title: "Total Documents",
      value: "128",
      change: "+12 this week",
      icon: Files,
      color: "blue"
    },
    {
      title: "Processed Documents",
      value: "116",
      change: "90.6% success rate",
      icon: FileCheck2,
      color: "green"
    },
    {
      title: "AI Conversations",
      value: "342",
      change: "+24 this week",
      icon: MessageSquare,
      color: "purple"
    }
  ];

  const documents = [
    {
      name: "Annual Financial Report.pdf",
      type: "PDF Document",
      date: "Dec 28, 2026",
      status: "Completed",
      icon: FileText
    },
    {
      name: "Employee Database.xlsx",
      type: "Excel Spreadsheet",
      date: "Dec 27, 2026",
      status: "Completed",
      icon: FileSpreadsheet
    },
    {
      name: "Company Guidelines.docx",
      type: "Word Document",
      date: "Dec 26, 2026",
      status: "Processing",
      icon: File
    }
  ];

  return (
    <div className="dashboard">

      <div className="welcome-section">
        <div>
          <span className="welcome-tag">OVERVIEW</span>
          <h1>Good evening, User 👋</h1>
          <p>
            Here's what's happening with your AI workspace today.
          </p>
          <BackendStatus />
        </div>

        <button className="primary-btn" onClick={() => navigate("/documents")}>
          <UploadCloud size={18} />
          Upload Document
        </button>
      </div>

      <div className="stats-grid">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>

              <div className="stat-top">
                <span>{stat.title}</span>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <h2>{stat.value}</h2>

              <div className="stat-change">
                <TrendingUp size={15} />
                <span>{stat.change}</span>
              </div>

            </div>
          );
        })}

      </div>

      <div className="dashboard-content">

        <section className="documents-panel">

          <div className="panel-header">
            <div>
              <h2>Recent Documents</h2>
              <p>Your recently uploaded files</p>
            </div>

            <button className="text-btn">
              View all <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="document-list">

            {documents.map((doc) => {
              const Icon = doc.icon;

              return (
                <div className="document-row" key={doc.name}>

                  <div className="document-icon">
                    <Icon size={21} />
                  </div>

                  <div className="document-info">
                    <strong>{doc.name}</strong>
                    <span>{doc.type}</span>
                  </div>

                  <span className="document-date">{doc.date}</span>

                  <span className={`status ${doc.status.toLowerCase()}`}>
                    {doc.status}
                  </span>

                </div>
              );
            })}

          </div>

        </section>

        <section className="assistant-panel">

          <div className="assistant-icon">
            <MessageSquare size={25} />
          </div>

          <span className="assistant-label">AI POWERED</span>

          <h2>Your AI Assistant is ready</h2>

          <p>
            Ask questions about your uploaded documents
            and get intelligent answers with relevant sources.
          </p>

          <button className="assistant-btn">
            Start a conversation
            <ArrowUpRight size={17} />
          </button>

        </section>

      </div>

    </div>
  );
}

export default Dashboard;
