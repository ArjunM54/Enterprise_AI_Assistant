
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Reusable API request function
async function apiRequest(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    console.error("API Request Failed:", error);
    throw error;
  }
}

// Check backend health
export function checkBackendHealth() {
  return apiRequest("/api/health");
}


// Send message to backend Chat API
export function sendChatMessage(message) {
  return apiRequest("/api/chat/message", {
    method: "POST",
    body: JSON.stringify({
      message: message,
    }),
  });
}