
import { useState, useRef } from "react";
import {
  UploadCloud,
  FileText,
  FileSpreadsheet,
  File,
  Search,
  Trash2,
  Download,
  CheckCircle2,
  Clock3,
  AlertCircle,
  X
} from "lucide-react";

function Documents() {

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const allowedExtensions = ["pdf", "docx", "xlsx", "txt"];
  const maxFileSize = 20 * 1024 * 1024;

  // Handle file selection
  const handleFiles = (selectedFiles) => {

    setError("");

    const newDocuments = [];

    Array.from(selectedFiles).forEach((file) => {

      const extension = file.name.split(".").pop().toLowerCase();

      if (!allowedExtensions.includes(extension)) {
        setError("Only PDF, DOCX, XLSX and TXT files are allowed.");
        return;
      }

      if (file.size > maxFileSize) {
        setError(`${file.name} exceeds the 20 MB file limit.`);
        return;
      }

      const newDocument = {
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        type: extension.toUpperCase(),
        date: new Date().toLocaleDateString(),
        status: "Pending",
        file: file
      };

      newDocuments.push(newDocument);

    });

    setDocuments((previous) => [...previous, ...newDocuments]);

  };

  // Open file picker
  const openFilePicker = () => {
    fileInputRef.current.click();
  };

  // Handle input change
  const handleInputChange = (event) => {
    handleFiles(event.target.files);
    event.target.value = "";
  };

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    handleFiles(event.dataTransfer.files);
  };

  // Delete document
  const deleteDocument = (id) => {
    setDocuments((previous) =>
      previous.filter((doc) => doc.id !== id)
    );
  };

  // Format file size
  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // Search documents
  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  const getFileIcon = (type) => {
    if (type === "XLSX") return FileSpreadsheet;
    if (type === "PDF" || type === "DOCX") return FileText;
    return File;
  };

  const getStatusIcon = (status) => {
    if (status === "Completed") return CheckCircle2;
    if (status === "Failed") return AlertCircle;
    return Clock3;
  };

  return (
    <div className="documents-page">

      {/* Page heading */}

      <div className="page-heading">
        <div>
          <span className="welcome-tag">KNOWLEDGE BASE</span>
          <h1>Documents</h1>
          <p>Upload and manage your knowledge base documents.</p>
        </div>

        <button
          className="primary-btn"
          onClick={openFilePicker}
        >
          <UploadCloud size={18} />
          Upload Files
        </button>
      </div>

      {/* Hidden file input */}

      <input
        type="file"
        ref={fileInputRef}
        hidden
        multiple
        accept=".pdf,.docx,.xlsx,.txt"
        onChange={handleInputChange}
      />

      {/* Upload area */}

      <div
        className="upload-zone"
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        onClick={openFilePicker}
      >
        <div className="upload-icon">
          <UploadCloud size={30} />
        </div>

        <h3>Drag and drop your documents here</h3>

        <p>or click to browse files from your computer</p>

        <span>PDF, DOCX, XLSX, TXT · Maximum 20 MB per file</span>
      </div>

      {/* Validation error */}

      {error && (
        <div className="upload-error">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button onClick={() => setError("")} aria-label="Dismiss error">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Document statistics */}

      <div className="document-summary">

        <div className="summary-card">
          <span>Total Documents</span>
          <h2>{documents.length}</h2>
        </div>

        <div className="summary-card">
          <span>Pending</span>
          <h2>
            {documents.filter((doc) => doc.status === "Pending").length}
          </h2>
        </div>

        <div className="summary-card">
          <span>Completed</span>
          <h2>
            {documents.filter((doc) => doc.status === "Completed").length}
          </h2>
        </div>

      </div>

      {/* Document table */}

      <div className="documents-table-panel">

        <div className="table-heading">
          <div>
            <h2>All Documents</h2>
            <p>Manage your uploaded files</p>
          </div>

          <div className="document-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="table-scroll">
          <table className="documents-table">

            <thead>
              <tr>
                <th>Document Name</th>
                <th>File Type</th>
                <th>Size</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredDocuments.length > 0 ? (

                filteredDocuments.map((doc) => {

                  const Icon = getFileIcon(doc.type);
                  const StatusIcon = getStatusIcon(doc.status);

                  return (
                    <tr key={doc.id}>

                      <td>
                        <div className="table-file-name">
                          <div className="document-icon">
                            <Icon size={19} />
                          </div>
                          <strong>{doc.name}</strong>
                        </div>
                      </td>

                      <td>{doc.type}</td>

                      <td>{formatSize(doc.size)}</td>

                      <td>{doc.date}</td>

                      <td>
                        <span
                          className={`status ${doc.status.toLowerCase()}`}
                        >
                          <StatusIcon size={13} />
                          {doc.status}
                        </span>
                      </td>

                      <td>
                        <div className="table-actions">

                          <button
                            title="Download"
                            aria-label={`Download ${doc.name}`}
                            onClick={() => {
                              const url = URL.createObjectURL(doc.file);
                              const link = document.createElement("a");
                              link.href = url;
                              link.download = doc.name;
                              link.click();
                              URL.revokeObjectURL(url);
                            }}
                          >
                            <Download size={17} />
                          </button>

                          <button
                            title="Delete"
                            aria-label={`Delete ${doc.name}`}
                            className="delete-btn"
                            onClick={() => deleteDocument(doc.id)}
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );

                })

              ) : (

                <tr>
                  <td colSpan="6" className="empty-state">
                    <FileText size={30} />
                    <p>
                      {documents.length === 0
                        ? "No documents uploaded yet."
                        : "No matching documents found."}
                    </p>
                  </td>
                </tr>

              )}

            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

export default Documents;
