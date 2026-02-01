import React, { useState, useEffect, useRef } from 'react';

const CountdownTimer = () => {
  // 1. States (Time in milliseconds)
  const [timeLeft, setTimeLeft] = useState(0); //Ms
  const [isActive, setIsActive] = useState(false);
  const [inputTime, setInputTime] = useState(""); //Minutes

  const timerRef = useRef(null);

  //  Page refresh  timer run
  useEffect(() => {
    const savedTimer = JSON.parse(localStorage.getItem('timer_state'));
    
    if (savedTimer && savedTimer.status === 'Running') {
      const now = Date.now();
      const timePassed = now - savedTimer.lastUpdated;
      const newTimeLeft = Math.max(0, savedTimer.remaining - timePassed);

      if (newTimeLeft > 0) {
        setTimeLeft(newTimeLeft);
        setIsActive(true);
      }
    }
  }, []);

  //  Status 
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const state = {
        remaining: timeLeft,
        status: 'Running',
        lastUpdated: Date.now()
      };
      localStorage.setItem('timer_state', JSON.stringify(state));

      // 10ms update and  setInterval
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => (prev <= 10 ? 0 : prev - 10));
      }, 10);
    } else {
      clearInterval(timerRef.current);
      if (timeLeft === 0) {
        setIsActive(false);
        localStorage.removeItem('timer_state');
      } else {
        localStorage.setItem('timer_state', JSON.stringify({
          remaining: timeLeft,
          status: 'Paused',
          lastUpdated: Date.now()
        }));
      }
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, timeLeft]);

 
  const handleStart = () => {
    if (timeLeft > 0) {
      setIsActive(true);
    } else if (inputTime > 0) {
      setTimeLeft(inputTime * 60 * 1000); // Minutes to MS
      setIsActive(true);
      setInputTime("");
    }
  };

  // Format Time (MM:SS:ms)
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md border border-gray-100 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Precision Timer ⏱️</h2>

      <div className="text-center mb-8">
        <div className={`text-5xl font-mono font-bold py-4 rounded-lg bg-gray-900 text-green-400 border-4 ${isActive ? 'border-green-500 shadow-lg' : 'border-gray-700'}`}>
          {formatTime(timeLeft)}
        </div>
      </div>

      {!isActive && timeLeft === 0 && (
        <div className="flex gap-2 mb-6">
          <input 
            type="number" 
            placeholder="Minutes"
            className="flex-1 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            value={inputTime}
            onChange={(e) => setInputTime(e.target.value)}
          />
        </div>
      )}

      <div className="flex gap-4">
        {!isActive ? (
          <button onClick={handleStart} className="flex-1 bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700 shadow-md">
            {timeLeft > 0 ? "RESUME" : "START"}
          </button>
        ) : (
          <button onClick={() => setIsActive(false)} className="flex-1 bg-yellow-500 text-white p-3 rounded-lg font-bold hover:bg-yellow-600 shadow-md">
            PAUSE
          </button>
        )}

        <button 
          onClick={() => { setIsActive(false); setTimeLeft(0); localStorage.removeItem('timer_state'); }}
          className="flex-1 bg-red-500 text-white p-3 rounded-lg font-bold hover:bg-red-600 shadow-md"
        >
          RESET
        </button>
      </div>

      <p className="text-[10px] text-gray-400 mt-4 text-center italic">
        *Persistence: Refreshing the page won't stop the countdown!
      </p>
    </div>
  );
};

export default CountdownTimer;