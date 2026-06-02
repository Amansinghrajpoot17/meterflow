import { useState, useEffect } from "react";
import API from "../services/api";

// ✅ Type for each metric
type Metric = {
  name: string;
  value: string | number;
};

// ✅ Type for API response
type DashboardData = {
  metrics: Metric[];
};

export default function DashboardCards() {
  const [data, setData] = useState<DashboardData>({
    metrics: [],
  });
  const [loading, setLoading] = useState(true);

  const apiKey = localStorage.getItem("apiKey");

  useEffect(() => {
    if (apiKey) {
      API.get<DashboardData>("/dashboard", {
        headers: {
          "x-api-key": apiKey,
        },
      })
        .then((res) => {
          setData(res.data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [apiKey]);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div className="grid">
      {/* API Key Card */}
      <div className="card">
        <h3>Your API Key</h3>
        <p className="apikey">{apiKey}</p>
        <button
          onClick={() => {
            navigator.clipboard.writeText(apiKey || "");
            alert("API Key copied!");
          }}
        >
          Copy
        </button>
      </div>

      {/* Metrics */}
      {data.metrics.map((metric, i) => (
        <div key={i} className="card">
          <h3>{metric.name}</h3>
          <p>{metric.value}</p>
        </div>
      ))}
    </div>
  );
}