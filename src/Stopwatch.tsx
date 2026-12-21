import React, {useState, useEffect, useRef} from "react"

function Stopwatch(){

    const [running, setRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const startTimeRef = useRef<number>(0);

    useEffect(() => {
        if (running) {
            const intervalId = setInterval(() => {
                setElapsedTime(performance.now() - startTimeRef.current);
            }, 10);

            return () => clearInterval(intervalId);
        }
    }, [running]);

    function start() {
        startTimeRef.current = performance.now() - elapsedTime;
        setRunning(true);
    }

    function stop() {
        if (!running) return;

        setElapsedTime(performance.now() - startTimeRef.current);
        setRunning(false);
    }

    function reset() {
        setElapsedTime(0);
        setRunning(false);
    }

    function formatTime() {
        const hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        const minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
        const seconds = Math.floor(elapsedTime / 1000 % 60);
        const milliseconds = Math.floor(elapsedTime % 1000 / 10);

        const h = hours.toString().padStart(2, "0");
        const m = minutes.toString().padStart(2, "0");
        const s = seconds.toString().padStart(2, "0");
        const ms = milliseconds.toString().padStart(2, "0");

        return hours > 0
            ? `${h}:${m}:${s}:${ms}`
            : `${m}:${s}:${ms}`;
    }

    return(
        <div className="stopwatch-container">

            <div className="display">

                {formatTime()}

            </div>

            <div className="controls">

                <button className="start-button" onClick={start}>Start</button>
                <button className="stop-button" onClick={stop}>Stop</button>
                <button className="reset-button" onClick={reset}>Reset</button>

            </div>

        </div>
    )
}

export default Stopwatch