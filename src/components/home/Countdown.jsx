import React, { useState, useEffect } from "react";

const formatTime = (millisLeft) => {
  if (millisLeft <= 0) return "Expired";

  const secondsLeft = Math.floor(millisLeft / 1000);
  const minutesLeft = Math.floor(secondsLeft / 60);
  const hoursLeft = Math.floor(minutesLeft / 60);

  const seconds = secondsLeft % 60;
  const minutes = minutesLeft % 60;

  return `${hoursLeft}h ${minutes}m ${seconds}s`;
};

const Countdown = ({ expiryDate }) => {
  const [timeText, setTimeText] = useState(
    expiryDate == null
      ? "00:00:00"
      : formatTime(expiryDate - Date.now())
  );

  useEffect(() => {
    if (expiryDate == null) {
      setTimeText("");
      return;
    }

    let intervalId;
    const updateTimer = () => {
      const millisLeft = expiryDate - Date.now();
      setTimeText(formatTime(millisLeft));
      if (millisLeft <= 0 && intervalId) clearInterval(intervalId);
    };

    updateTimer();

    if (expiryDate > Date.now()) {
      intervalId = setInterval(updateTimer, 1000);
    }

    return () => clearInterval(intervalId);
  }, [expiryDate]);

    if (expiryDate == null) {
      return null
    }

  return <div className="de_countdown">{timeText}</div>;
};

export default Countdown;