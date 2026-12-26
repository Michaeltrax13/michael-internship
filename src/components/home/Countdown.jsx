import React, { useState, useEffect } from "react";

const Countdown = ({ expiryDate }) => {
  const [timeText, setTimeText] = useState("");

  useEffect(() => {
    // If the API item has no expiryDate, do nothing
    if (!expiryDate) return "00:00:00";

    const updateTimer = () => {
      const millisLeft = expiryDate - Date.now();

      // Stop and show expired if the time has passed
      if (millisLeft <= 0) {
        setTimeText("Expired");
        return;
      }

      const secondsLeft = Math.floor(millisLeft / 1000);
      const minutesLeft = Math.floor(secondsLeft / 60);
      const hoursLeft = Math.floor(minutesLeft / 60);

      const seconds = secondsLeft % 60;
      const minutes = minutesLeft % 60;

      // Format as "Xh Ym Zs"
      setTimeText(`${hoursLeft}h ${minutes}m ${seconds}s`);
    };

    // Run immediately on mount so there is no 1-second blank delay
    updateTimer();

    // Update every 1000ms (1 second) automatically without buttons
    const intervalId = setInterval(updateTimer, 1000);

    // Cleanup the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, [expiryDate]);

  // Return nothing if there is no expiryDate
  if (!expiryDate) return "00:00:00";

  return <div className="de_countdown">{timeText}</div>;
};

export default Countdown;