import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [form, setForm] = useState({
    starting_portfolio: 3000000,
    annual_return: 6,
    annual_inflation: 3,
    monthly_withdrawal: 8000,
    retirement_start_year: 0,
    years: 40,
  });

  const [simulation, setSimulation] = useState(null);

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: Number(event.target.value),
    });
  }

  async function runSimulation() {
    const response = await fetch("http://127.0.0.1:8000/simulate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();
    setSimulation(data);
  }

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Financial Simulator MVP</h1>

      <div className="chart-wrapper">
        <label>
          Starting Portfolio
          <input
            name="starting_portfolio"
            type="number"
            value={form.starting_portfolio}
            onChange={updateField}
          />
        </label>
        <label>
          Annual Inflation %
          <input
            name="annual_inflation"
            type="number"
            value={form.annual_inflation}
            onChange={updateField}
          />
        </label>
        <label>
          Expected Annual Return %
          <input
            name="annual_return"
            type="number"
            value={form.annual_return}
            onChange={updateField}
          />
        </label>

        <label>
          Monthly Withdrawal
          <input
            name="monthly_withdrawal"
            type="number"
            value={form.monthly_withdrawal}
            onChange={updateField}
          />
        </label>

        <label>
          Retirement Start Year
          <input
            name="retirement_start_year"
            type="number"
            value={form.retirement_start_year}
            onChange={updateField}
          />
        </label>

        <label>
          Simulation Years
          <input
            name="years"
            type="number"
            value={form.years}
            onChange={updateField}
          />
        </label>

        <button onClick={runSimulation}>
          Run Simulation
        </button>
      </div>

      {simulation && (
        <>
          <h2>
            {simulation.success
              ? "Plan survives the full simulation"
              : `Assets depleted in year ${simulation.depletion_year}`}
          </h2>

          <p>
            Ending balance: ${simulation.ending_balance.toLocaleString()}
          </p>

          <div style={{ width: "100%", height: 420 }}>
            <ResponsiveContainer>
              <LineChart
                data={simulation.results}
                margin={{
                  top: 20,
                  right: 40,
                  left: 100,
                  bottom: 20,
                }}
              >
                <XAxis dataKey="year" />

                <YAxis
                  width={120}
                  tickFormatter={(value) =>
                    `$${Math.round(value).toLocaleString()}`
                  }
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="portfolio"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}

export default App;