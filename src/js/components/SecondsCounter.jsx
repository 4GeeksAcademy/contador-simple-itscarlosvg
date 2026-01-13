import React from "react";

const SecondsCounter = ({ seconds }) => {
    const formatted = String(seconds).padStart(6, "0");

    return (
        <div className="bigCounter">
            <div className="calendar">
                <i className="far fa-clock"></i>
            </div>

            {formatted.split("").map((digit, index) => (
                <div key={index} className="digit">
                    {digit}
                </div>
            ))}
        </div>
    );
};

export default SecondsCounter;
