import React from "react";
import "./Background.css";

const Background = () => {
  return (
    <div className="space-background">

      <div className="nebula nebula1"></div>
      <div className="nebula nebula2"></div>
      <div className="nebula nebula3"></div>
      <div className="nebula nebula4"></div>

      <div className="stars-layer">
        {[...Array(250)].map((_, i) => (
          <span
            key={i}
            className={`star star-${(i % 3) + 1}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Meteors */}

      <div className="meteor meteor1"></div>
      <div className="meteor meteor2"></div>

    </div>
  );
};

export default Background;