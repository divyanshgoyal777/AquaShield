import React, { useState, useEffect } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FiAlertTriangle, FiTrendingUp } from "react-icons/fi";
import { MdWaterDrop, MdOutlineScience } from "react-icons/md";

const generateLogicalData = () => {
  const pH = (6.5 + Math.random() * 1.5).toFixed(2);
  const tds = Math.floor(300 + Math.random() * 300);
  let contamination = "Low";
  if (pH < 6.5 || pH > 8.0) contamination = "High";
  const mainTank = Math.floor(50 + Math.random() * 50);
  const secondaryTank = Math.floor(30 + Math.random() * 70);
  const demandPrediction = mainTank < 60 ? "Increasing" : "Stable";
  const efficiency = tds > 500 ? "Moderate" : "High";
  const leakDetected = Math.random() > 0.9;
  const leakStatus = leakDetected ? "Leak Detected!" : "No Leak Detected";
  const finalEfficiency = leakDetected ? "Moderate" : efficiency;
  return {
    waterQuality: { pH, tds, contamination },
    tankLevels: { mainTank, secondaryTank },
    purificationMethod: "RO Filtration",
    leakStatus,
    aiInsights: { demandPrediction, efficiency: finalEfficiency },
    chartData: Array.from({ length: 5 }, (_, i) => ({
      time: `${10 + i} AM`,
      pH: (6.5 + Math.random() * 1.5).toFixed(2),
      tds: Math.floor(300 + Math.random() * 300),
    })),
  };
};

const Dashboard = () => {
  const [data, setData] = useState(generateLogicalData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateLogicalData());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 text-gray-900 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-blue-700">
          AquaShield Dashboard
        </h1>
        <button
          className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition hover:cursor-pointer"
          onClick={() => setData(generateLogicalData())}
        >
          Refresh Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
          <MdWaterDrop className="text-blue-500 text-5xl" />
          <div>
            <h2 className="text-xl font-semibold text-gray-700">
              Water Quality
            </h2>
            <p className="text-gray-600">
              <strong>pH Level:</strong> {data.waterQuality.pH}
            </p>
            <p className="text-gray-600">
              <strong>TDS:</strong> {data.waterQuality.tds} ppm
            </p>
            <p className="text-gray-600">
              <strong>Contamination:</strong> {data.waterQuality.contamination}
            </p>
            <span
              className={`inline-block mt-3 px-3 py-1 rounded-md text-white ${
                data.waterQuality.contamination === "Low"
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            >
              {data.waterQuality.contamination}
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Water Storage Levels
          </h2>
          <div className="flex gap-6">
            <div className="w-24">
              <CircularProgressbar
                value={data.tankLevels.mainTank}
                text={`${data.tankLevels.mainTank}%`}
                styles={buildStyles({
                  textSize: "16px",
                  pathColor: "#4f46e5",
                  textColor: "#4f46e5",
                })}
              />
              <p className="text-center mt-2 text-gray-600">Main Tank</p>
            </div>
            <div className="w-24">
              <CircularProgressbar
                value={data.tankLevels.secondaryTank}
                text={`${data.tankLevels.secondaryTank}%`}
                styles={buildStyles({
                  textSize: "16px",
                  pathColor: "#059669",
                  textColor: "#059669",
                })}
              />
              <p className="text-center mt-2 text-gray-600">Secondary Tank</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
          <MdOutlineScience className="text-indigo-500 text-5xl" />
          <div>
            <h2 className="text-xl font-semibold text-gray-700">
              Active Purification
            </h2>
            <p className="text-gray-600">
              <strong>Method:</strong> {data.purificationMethod}
            </p>
            <span className="inline-block mt-3 px-3 py-1 rounded-md bg-indigo-500 text-white">
              {data.purificationMethod}
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
          <FiAlertTriangle className="text-red-500 text-5xl" />
          <div>
            <h2 className="text-xl font-semibold text-gray-700">
              Leak Detection
            </h2>
            <p className="text-gray-600">{data.leakStatus}</p>
            <span
              className={`inline-block mt-3 px-3 py-1 rounded-md text-white ${
                data.leakStatus === "No Leak Detected"
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            >
              {data.leakStatus}
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4">
          <FiTrendingUp className="text-blue-500 text-5xl" />
          <div>
            <h2 className="text-xl font-semibold text-gray-700">
              AI Predictions
            </h2>
            <p className="text-gray-600">
              <strong>Demand Prediction:</strong>{" "}
              {data.aiInsights.demandPrediction}
            </p>
            <p className="text-gray-600">
              <strong>System Efficiency:</strong> {data.aiInsights.efficiency}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 mt-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <FiTrendingUp className="text-blue-500 text-3xl" /> Water Quality
          Trends
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="pH"
              stroke="#4f46e5"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="tds"
              stroke="#059669"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
