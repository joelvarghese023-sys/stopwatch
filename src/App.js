import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const formatTime = (t) => {
  const ms = ("0" + ((t / 10) % 100)).slice(-2);
  const sec = ("0" + Math.floor((t / 1000) % 60)).slice(-2);
  const min = ("0" + Math.floor((t / 60000) % 60)).slice(-2);
  return `${min}:${sec}:${ms}`;
};

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => setTime((prev) => prev + 10), 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const lapRows = useMemo(() => {
    const rows = laps.map((lap, index) => ({
      number: index + 1,
      total: lap,
      delta: index === 0 ? lap : lap - laps[index - 1],
    }));
    return rows.reverse(); // newest first
  }, [laps]);

  const fastestLap = laps.length ? Math.min(...laps) : null;
  const longestSegment = lapRows.length
    ? Math.max(...lapRows.map((row) => row.delta))
    : 0;
  const averageLap = laps.length
    ? Math.round(laps.reduce((sum, lap) => sum + lap, 0) / laps.length)
    : null;
  const lastLap = laps.length ? laps[laps.length - 1] : null;

  const toggleTimer = () => setIsRunning((prev) => !prev);
  const recordLap = () => isRunning && setLaps((prev) => [...prev, time]);
  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  return (
    <div className="app">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />

      <div className="container">
        <header className="headline">
          <span className="pill">Precision timing</span>
          <div className="title-row">
            <h1>TASK2</h1>
            <span className={`status ${isRunning ? "live" : "idle"}`}>
              {isRunning ? "Running" : "Paused"}
            </span>
          </div>
          <p className="lede">
         Built an interactive stopwatch using React with start, pause, reset, and lap features, styled with a modern dark UI and deployed via GitHub Pages.
          </p>
        </header>

        <div className="layout">
          <section className="panel timer-panel">
            <div className="time-block">
              <p className="eyebrow">Elapsed time</p>
              <p className="time">{formatTime(time)}</p>
            </div>

            <div className="controls">
              <button
                className={`btn ${isRunning ? "btn-amber" : "btn-mint"}`}
                onClick={toggleTimer}
              >
                {isRunning ? "Pause" : "Start"}
              </button>
              <button
                className="btn btn-ink"
                onClick={recordLap}
                disabled={!isRunning}
              >
                Mark Lap
              </button>
              <button className="btn btn-ghost" onClick={resetTimer}>
                Reset
              </button>
            </div>

            <div className="meta-grid">
              <div className="stat">
                <p className="label">Total laps</p>
                <p className="value">{laps.length}</p>
              </div>
              <div className="stat">
                <p className="label">Fastest</p>
                <p className="value">
                  {fastestLap !== null ? formatTime(fastestLap) : "—"}
                </p>
              </div>
              <div className="stat">
                <p className="label">Average</p>
                <p className="value">
                  {averageLap !== null ? formatTime(averageLap) : "—"}
                </p>
              </div>
              <div className="stat">
                <p className="label">Last lap</p>
                <p className="value">
                  {lastLap !== null ? formatTime(lastLap) : "—"}
                </p>
              </div>
            </div>
          </section>

          <section className="panel laps-panel">
            <div className="panel-header">
              <div>
                <p className="overline">Lap history</p>
                <h3>Splits with context</h3>
              </div>
              <button
                className="btn btn-ghost subtle"
                onClick={() => setLaps([])}
                disabled={!laps.length}
              >
                Clear
              </button>
            </div>

            <div className="lap-list">
              {lapRows.length === 0 && (
                <div className="empty">
                  <p>No laps yet</p>
                  <span>Start the timer, then mark laps to track splits.</span>
                </div>
              )}

              {lapRows.map((row) => {
                const width = longestSegment
                  ? Math.max((row.delta / longestSegment) * 100, 12)
                  : 12;
                return (
                  <div key={row.number} className="lap-row">
                    <div className="lap-chip">Lap {row.number}</div>
                    <div className="lap-body">
                      <div className="lap-meta">
                        <span className="delta">+{formatTime(row.delta)}</span>
                        <span className="total">{formatTime(row.total)}</span>
                      </div>
                      <div className="lap-bar">
                        <div
                          className="lap-bar-fill"
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
