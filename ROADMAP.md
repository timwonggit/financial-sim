# Financial Simulator Roadmap

## Current Status
Bare-bones local MVP is running:
- React/Vite frontend
- FastAPI Python backend
- Basic portfolio growth + drawdown simulation
- Recharts line graph

---

## Milestone 1: Solid MVP Simulator
Goal: Make the current simulator trustworthy and useful.

Tasks:
- [ ] Clean up inputs and labels
- [ ] Add inflation-adjusted withdrawals
- [ ] Add yearly table output
- [ ] Add summary cards
- [ ] Add audit log per year
- [ ] Validate edge cases

Success criteria:
User can enter a portfolio, return rate, withdrawal amount, inflation rate, and years, then see whether assets last.

---

## Milestone 2: LLM-Auditable Output
Goal: Every result can be explained and reconstructed.

Tasks:
- [ ] Add state_before
- [ ] Add inputs
- [ ] Add calculations
- [ ] Add state_after
- [ ] Add plain-English explanation
- [ ] Display audit records in frontend

---

## Milestone 3: Scenario Comparison
Goal: Compare multiple planning assumptions.

Tasks:
- [ ] Conservative / expected / optimistic scenarios
- [ ] Compare withdrawal levels
- [ ] Compare retirement start dates
- [ ] Add multi-line chart

---

## Milestone 4: Monte Carlo
Goal: Add stochastic simulation.

Tasks:
- [ ] Add random annual/monthly returns
- [ ] Add seed support
- [ ] Add percentile outcomes
- [ ] Add success probability
- [ ] Add histogram chart

---

## Milestone 5: Modular Simulation Engine
Goal: Move from one function to plug-in modules.

Tasks:
- [ ] Create simulator interface
- [ ] Create portfolio module
- [ ] Create withdrawal module
- [ ] Create inflation module
- [ ] Create audit module

---

## Milestone 6: Better UX
Goal: Make it feel like a real planning tool.

Tasks:
- [ ] Better layout
- [ ] Currency formatting
- [ ] Responsive design
- [ ] Save/load scenarios
- [ ] Export CSV/JSON