import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export default function ScoreRadarChart({ skillsScore, experienceScore, educationScore }) {
  const data = [
    { subject: "Skills", value: skillsScore },
    { subject: "Experience", value: experienceScore },
    { subject: "Education", value: educationScore },
  ];

  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={data} outerRadius="75%">
        <PolarGrid stroke="#232A3B" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: "#8B93A7", fontSize: 12 }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 100]}
          tick={{ fill: "#8B93A7", fontSize: 10 }}
          axisLine={false}
        />
        <Radar
          name="Score"
          dataKey="value"
          stroke="#4F8CFF"
          fill="#4F8CFF"
          fillOpacity={0.28}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
