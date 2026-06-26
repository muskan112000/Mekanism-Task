import React, { useState, useEffect } from "react";

const ProgressTimer = () => {
  const [minutesInput, setMinutesInput] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsActive(false);

      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  const handleAddTime = (e: any) => {
    e.preventDefault();
    setTotalDuration(0);
    const parsedMinutes = parseFloat(minutesInput);

    if (isNaN(parsedMinutes) || parsedMinutes <= 0) {
      alert("Please enter a valid number of minutes.");
      return;
    }

    const additionalSeconds = Math.round(parsedMinutes * 60);

    setSecondsLeft((prev) => prev + additionalSeconds);
    setTotalDuration((prev) => prev + additionalSeconds);
    setIsActive(true);
    setMinutesInput("");
  };

  const progressPercentage =
    totalDuration > 0
      ? ((totalDuration - secondsLeft) / totalDuration) * 100
      : 0;

  return (
    <div>
      <h2 style={styles.title}>-----Time 1.5 Hrs------</h2>

      <form onSubmit={handleAddTime} style={styles.form}>
        <input
          type="number"
          step="any"
          value={minutesInput}
          onChange={(e) => setMinutesInput(e.target.value)}
          placeholder="Enter minutes"
          style={styles.input}
          disabled={secondsLeft > 0}
        />
        <button type="submit" style={styles.button} disabled={secondsLeft > 0}>
          {"Start"}
        </button>
      </form>

      <div style={styles.progressBarTrack}>
        <div
          style={{
            ...styles.progressBarFiller,
            width: `${progressPercentage}%`,
          }}
        />
      </div>

      <div style={styles.statusText}>
        {secondsLeft > 0 ? `${Math.round(progressPercentage)}% Completed` : ""}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    border: "1px solid #ddd",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  title: {
    margin: "0 0 20px 0",
    color: "#333",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "25px",
  },
  input: {
    flex: 1,
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  timerDisplay: {
    fontSize: "48px",
    fontWeight: "bold",
    marginBottom: "20px",
    fontFamily: "monospace",
    color: "#222",
  },
  progressBarTrack: {
    width: "100%",
    height: "20px",
    backgroundColor: "#e0e0e0",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "10px",
  },
  progressBarFiller: {
    height: "100%",
    backgroundColor: "#007bff",
    transition: "width 1s linear", // Smooth incremental movement
  },
  statusText: {
    fontSize: "14px",
    color: "#666",
  },
};

export default ProgressTimer;
