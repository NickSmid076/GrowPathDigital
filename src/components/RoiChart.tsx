"use client";

import { motion } from "framer-motion";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import type { RoiResult } from "@/types/roi";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

export default function RoiChart({ result }: { result: RoiResult }) {
  const lineData = {
    labels: result.roiProgression.map((d) => d.month),
    datasets: [
      {
        label: "ROI Progression",
        data: result.roiProgression.map((d) => d.roi),
        borderColor: "#00E0C6",
        backgroundColor: "rgba(0,224,198,0.2)",
        tension: 0.4,
        fill: true,
        pointRadius: 0,
      },
    ],
  };
  const barData = {
    labels: result.timeSavedByDept.map((d) => d.dept),
    datasets: [
      {
        label: "Time Saved (hrs/wk)",
        data: result.timeSavedByDept.map((d) => d.hours),
        backgroundColor: "#00A86B",
        borderRadius: 8,
      },
    ],
  };
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h4 className="text-white/80 font-semibold mb-4">ROI Progression (12 Months)</h4>
        <Line data={lineData} options={{
          plugins: { legend: { display: false } },
          scales: { x: { grid: { display: false } }, y: { grid: { display: false } } },
        }} />
      </div>
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h4 className="text-white/80 font-semibold mb-4">Time Saved by Department (Hours/Week per Employee)</h4>
        <Bar data={barData} options={{
          plugins: { legend: { display: false } },
          scales: { x: { grid: { display: false } }, y: { grid: { display: false } } },
        }} />
      </div>
    </div>
  );
}
