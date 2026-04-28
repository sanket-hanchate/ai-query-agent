import { useState, useRef, useEffect } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const responseRef = useRef(null);

  const handleSubmit = async () => {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: 1,
          question: question,
        }),
      });

      const data = await res.json();
      setResponse(data);
      setQuestion("");
    } catch (error) {
      setResponse({ error: "Something went wrong" });
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [response]);

  return (
    <div style={styles.pageContainer}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>AI Query Engine</h1>
          <p style={styles.subtitle}>Ask intelligent questions about your financial data</p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={styles.chatContainer}>
        {/* Empty State */}
        {!response && !loading && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>💬</div>
            <h2 style={styles.emptyTitle}>Ask a question to get started</h2>
            <p style={styles.emptySubtitle}>
              Try: "How much did I spend on food?" or "What was my highest transaction?"
            </p>
          </div>
        )}

        {/* Response Area */}
        {response && !loading && (
          <div style={styles.responseContainer} ref={responseRef}>
            {response.error ? (
              <div style={styles.errorCard}>
                <div style={styles.errorIcon}>⚠️</div>
                <p style={styles.errorText}>{response.error}</p>
              </div>
            ) : (
              <>
                {/* Question Display */}
                <div style={styles.questionBubble}>
                  <p style={styles.questionText}>{question || "Your query"}</p>
                </div>

                {/* Source Badge */}
                <div style={styles.sourceBadgeContainer}>
                  <span style={styles.sourceBadge}>
                    📊 Source: <strong>{response.source}</strong>
                  </span>
                </div>

                {/* SQL Card */}
                <div style={styles.card}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>Generated SQL</h3>
                  </div>
                  <div style={styles.cardBody}>
                    <code style={styles.sqlCode}>{response.sql}</code>
                  </div>
                </div>

                {/* Result Card */}
                <div style={styles.card}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>Result</h3>
                  </div>
                  <div style={styles.cardBody}>
                    <p style={styles.resultText}>{response.result}</p>
                  </div>
                </div>

                {/* Insight Card */}
                <div style={styles.card}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>Insight</h3>
                  </div>
                  <div style={styles.cardBody}>
                    <p style={styles.insightText}>{response.insight}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div style={styles.loadingContainer}>
            <div style={styles.spinner}></div>
            <p style={styles.loadingText}>Analyzing your query...</p>
          </div>
        )}
      </div>

      {/* Fixed Input Area */}
      <div style={styles.inputFooter}>
        <div style={styles.inputWrapper}>
          <textarea
            ref={inputRef}
            type="text"
            placeholder="Ask: How much did I spend on food?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            style={styles.input}
            rows="1"
          />
          <button
            onClick={handleSubmit}
            disabled={!question.trim() || loading}
            style={{
              ...styles.button,
              opacity: !question.trim() || loading ? 0.5 : 1,
            }}
          >
            {loading ? "..." : "→"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    backgroundColor: "#0f172a",
    color: "#f1f5f9",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    overflow: "hidden",
  },

  header: {
    background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    padding: "24px 0",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
  },

  headerContent: {
    maxWidth: "800px",
    margin: "0 auto",
    paddingX: "20px",
  },

  title: {
    fontSize: "28px",
    fontWeight: "700",
    margin: "0 0 8px 0",
    background: "linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },

  subtitle: {
    fontSize: "14px",
    color: "#94a3b8",
    margin: "0",
    fontWeight: "400",
  },

  chatContainer: {
    flex: 1,
    overflowY: "auto",
    padding: "24px",
    maxWidth: "900px",
    margin: "0 auto",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    scrollBehavior: "smooth",
    "&::-webkit-scrollbar": {
      width: "6px",
    },
    "&::-webkit-scrollbar-track": {
      background: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      background: "#334155",
      borderRadius: "3px",
    },
  },

  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    padding: "60px 20px",
    textAlign: "center",
  },

  emptyIcon: {
    fontSize: "64px",
    marginBottom: "8px",
  },

  emptyTitle: {
    fontSize: "24px",
    fontWeight: "600",
    margin: "0",
    color: "#f1f5f9",
  },

  emptySubtitle: {
    fontSize: "14px",
    color: "#94a3b8",
    margin: "0",
    maxWidth: "400px",
  },

  responseContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    animation: "fadeIn 0.3s ease-in",
  },

  questionBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#2563eb",
    color: "#f1f5f9",
    padding: "12px 16px",
    borderRadius: "16px",
    maxWidth: "70%",
    wordWrap: "break-word",
    boxShadow: "0 2px 8px rgba(37, 99, 235, 0.2)",
    animation: "slideUp 0.3s ease-out",
  },

  questionText: {
    margin: "0",
    fontSize: "14px",
    lineHeight: "1.5",
  },

  sourceBadgeContainer: {
    display: "flex",
    justifyContent: "flex-start",
    marginTop: "4px",
  },

  sourceBadge: {
    display: "inline-block",
    backgroundColor: "rgba(37, 99, 235, 0.15)",
    color: "#60a5fa",
    padding: "6px 12px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
    border: "1px solid rgba(37, 99, 235, 0.3)",
  },

  card: {
    backgroundColor: "#1e293b",
    border: "1px solid rgba(148, 163, 184, 0.1)",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
    transition: "all 0.2s ease",
    animation: "slideUp 0.4s ease-out",
    "&:hover": {
      borderColor: "rgba(37, 99, 235, 0.3)",
      boxShadow: "0 12px 32px rgba(37, 99, 235, 0.1)",
    },
  },

  cardHeader: {
    padding: "16px 20px",
    borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
    backgroundColor: "rgba(15, 23, 42, 0.5)",
  },

  cardTitle: {
    margin: "0",
    fontSize: "14px",
    fontWeight: "600",
    color: "#e2e8f0",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  cardBody: {
    padding: "20px",
  },

  sqlCode: {
    backgroundColor: "#0f172a",
    color: "#a8e6cf",
    padding: "12px 16px",
    borderRadius: "8px",
    fontSize: "13px",
    fontFamily: "'Courier New', monospace",
    lineHeight: "1.6",
    overflow: "auto",
    display: "block",
    whiteSpace: "pre-wrap",
    wordWrap: "break-word",
    border: "1px solid rgba(168, 230, 207, 0.1)",
  },

  resultText: {
    margin: "0",
    fontSize: "15px",
    lineHeight: "1.7",
    color: "#cbd5e1",
  },

  insightText: {
    margin: "0",
    fontSize: "15px",
    lineHeight: "1.7",
    color: "#cbd5e1",
  },

  errorCard: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    textAlign: "center",
  },

  errorIcon: {
    fontSize: "32px",
  },

  errorText: {
    margin: "0",
    color: "#fca5a5",
    fontSize: "14px",
    fontWeight: "500",
  },

  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    padding: "40px 20px",
  },

  spinner: {
    width: "40px",
    height: "40px",
    border: "3px solid rgba(37, 99, 235, 0.2)",
    borderTop: "3px solid #2563eb",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },

  loadingText: {
    fontSize: "14px",
    color: "#94a3b8",
    margin: "0",
  },

  inputFooter: {
    backgroundColor: "#0f172a",
    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
    padding: "16px 20px 20px",
    boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.3)",
  },

  inputWrapper: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "flex",
    gap: "12px",
    width: "100%",
  },

  input: {
    flex: 1,
    backgroundColor: "#1e293b",
    color: "#f1f5f9",
    border: "1px solid rgba(148, 163, 184, 0.2)",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
    transition: "all 0.2s ease",
    resize: "none",
    maxHeight: "120px",
    lineHeight: "1.5",
    "&:focus": {
      borderColor: "#2563eb",
      backgroundColor: "#1e293b",
      boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
    },
    "&::placeholder": {
      color: "#64748b",
    },
  },

  button: {
    backgroundColor: "#2563eb",
    color: "#f1f5f9",
    border: "none",
    borderRadius: "10px",
    padding: "12px 20px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "48px",
    height: "48px",
    whiteSpace: "nowrap",
    "&:hover:not(:disabled)": {
      backgroundColor: "#1d4ed8",
      boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
      transform: "translateY(-1px)",
    },
    "&:active:not(:disabled)": {
      transform: "translateY(0)",
    },
    "&:disabled": {
      cursor: "not-allowed",
      backgroundColor: "#334155",
    },
  },
};

// Add CSS animations via style tag
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    /* Custom scrollbar styling */
    div::-webkit-scrollbar {
      width: 6px;
    }

    div::-webkit-scrollbar-track {
      background: transparent;
    }

    div::-webkit-scrollbar-thumb {
      background: #334155;
      border-radius: 3px;
    }

    div::-webkit-scrollbar-thumb:hover {
      background: #475569;
    }

    textarea::-webkit-scrollbar {
      width: 6px;
    }

    textarea::-webkit-scrollbar-track {
      background: transparent;
    }

    textarea::-webkit-scrollbar-thumb {
      background: #334155;
      border-radius: 3px;
    }
  `;
  document.head.appendChild(style);
}

export default App;