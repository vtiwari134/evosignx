import { useState } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

// import { analyticsData } from "../../mock/analyticsMock";
import ChartFilter from "./ChartFilter";
import { analyticsData } from "../../mock/analticsMock";

const MonthlyOverview = () => {
  const [filter, setFilter] = useState("monthly");

  const data = analyticsData[filter];

  return (
    <div
      className="
      bg-white
      dark:bg-[#252B3B]
      rounded-2xl
      shadow-sm
      p-6
      h-[430px]
      "
    >
      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-semibold dark:text-white">
            Workflow Analytics
          </h2>

          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Documents processed over time
          </p>

        </div>

        <ChartFilter
          value={filter}
          onChange={setFilter}
        />

      </div>

      {/* Chart */}

      <div className="h-[320px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#374151"
              opacity={0.2}
            />

            <XAxis
              dataKey="name"
              tick={{
                fill: "#6B7280",
                fontSize: 12,
              }}
            />

            <YAxis
              tick={{
                fill: "#6B7280",
                fontSize: 12,
              }}
            />

            <Tooltip
              contentStyle={{
                background: "#1F2937",
                border: "none",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="completed"
              stroke="#2563EB"
              strokeWidth={3}
              dot={{
                r: 4,
              }}
              activeDot={{
                r: 7,
              }}
            />

            <Line
              type="monotone"
              dataKey="pending"
              stroke="#F59E0B"
              strokeWidth={3}
              dot={{
                r: 4,
              }}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default MonthlyOverview;