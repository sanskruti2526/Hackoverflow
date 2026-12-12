"use client";

import React, { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { scheduleData, DayKey, ScheduleEventType } from "../editionData";

export default function Schedule() {
  const [activeDay, setActiveDay] = useState<DayKey>(1);

  const getEventColor = (type: ScheduleEventType) => {
    const colors: Record<ScheduleEventType, string> = {
      registration: "#e75829",
      break: "#FFD47C",
      ceremony: "#e75829",
      setup: "#F2A03D",
      start: "#e75829",
      coding: "#F2A03D",
      networking: "#FFD47C",
      judging: "#e75829",
      submission: "#e75829",
      end: "#FFD47C",
      Banner: "#F2A03D",
      certificate: "#e75829",
    };
    return colors[type];
  };

  return (
    <section id="schedule" className="ep-schedule">
      <div className="schedule-section">
        <div className="schedule-content">
          <SectionHeader
            badge="3-Day Event"
            title="Event"
            gradientText="Schedule"
            subtitle="A 36-hour journey of innovation, collaboration, and creation"
          />

          <div className="day-selector">
            {[1, 2, 3].map((day) => (
              <button
                key={day}
                className={`day-button ${activeDay === day ? "active" : ""}`}
                onClick={() => setActiveDay(day as DayKey)}
              >
                Day {day}
              </button>
            ))}
          </div>

          <div className="timeline">
            {scheduleData[activeDay].map((item, index) => (
              <div key={index} className="timeline-item">
                <div
                  className="timeline-node"
                  style={{ borderColor: getEventColor(item.type) }}
                >
                  {item.icon}
                </div>

                <div className="timeline-card">
                  <div className="timeline-time">{item.time}</div>
                  <div className="timeline-title">{item.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
