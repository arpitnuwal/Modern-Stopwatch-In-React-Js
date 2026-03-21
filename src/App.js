import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const formatTime = (time) => {
    const hrs = Math.floor(time / 3600);
    const mins = Math.floor((time % 3600) / 60);
    const secs = time % 60;

    return (
      (hrs < 10 ? "0" : "") + hrs + ":" +
      (mins < 10 ? "0" : "") + mins + ":" +
      (secs < 10 ? "0" : "") + secs
    );
  };

  const startTimer = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const pauseTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setTime(0);
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="time">{formatTime(time)}</h1>

        <div className="buttons">
          <button className="btn start" onClick={startTimer}>Start</button>
          <button className="btn pause" onClick={pauseTimer}>Pause</button>
          <button className="btn reset" onClick={resetTimer}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;