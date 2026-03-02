import React from 'react';

export const Timer = ({ time }) => {
    const isCritical = time <= 10;

    return (
        <div className={`timer ${isCritical ? 'critical' : ''}`}>
            <span className="timer-value">{time}</span>
            <span className="timer-unit">s</span>
        </div>
    );
};
