import { useEffect, useState } from "react";

type Props = {
  message: string;
  type?: "success" | "error" | "info";
  duration?: number;
};

export const Toast = ({
  message,
  type = "info",
  duration = 3000,
}: Props) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null;

  const colors: Record<string, string> = {
    success: "#4caf50",
    error: "#f44336",
    info: "#2196f3",
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: colors[type],
        color: "white",
        padding: "12px 16px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      {message}
      <button
        onClick={() => setVisible(false)}
        style={{
          marginLeft: "10px",
          background: "none",
          border: "none",
          color: "white",
          cursor: "pointer",
        }}
      >
        ✖
      </button>
    </div>
  );
};