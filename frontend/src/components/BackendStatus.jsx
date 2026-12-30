
import { useEffect, useState } from "react";
import { checkBackendHealth } from "../services/api";

function BackendStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    async function checkConnection() {
      try {
        await checkBackendHealth();
        setStatus("online");
      } catch (error) {
        setStatus("offline");
      }
    }

    checkConnection();
  }, []);

  return (
    <div className="backend-status">
      {status === "checking" && "Checking backend connection..."}

      {status === "online" && "🟢 Backend Connected"}

      {status === "offline" && "🔴 Backend Disconnected"}
    </div>
  );
}

export default BackendStatus;
