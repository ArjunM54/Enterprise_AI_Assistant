
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Documents from "./pages/Documents.jsx"
import Chat from "./pages/Chat.jsx"
import Settings from "./pages/Settings.jsx";

function Placeholder({ title }) {
  return (
    <div className="placeholder-page">
      <h1>{title}</h1>
      <p>This section will be developed in our next tasks.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        <Sidebar />

        <div className="main-section">
          <Header />

          <main className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
