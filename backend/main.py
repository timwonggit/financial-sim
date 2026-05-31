from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SimulationInput(BaseModel):
    starting_portfolio: float
    annual_inflation: float
    annual_return: float
    monthly_withdrawal: float
    retirement_start_year: int
    years: int

@app.post("/simulate")
def simulate(data: SimulationInput):
    portfolio = data.starting_portfolio
    annual_return = data.annual_return / 100
    annual_inflation = data.annual_inflation / 100
    monthly_return = (1 + annual_return) ** (1 / 12) - 1

    results = []
    depletion_year = None

    for year in range(data.years + 1):
        results.append({
            "year": year,
            "portfolio": round(portfolio, 2),
            "monthly_withdrawal": round(data.monthly_withdrawal * ((1 + annual_inflation) ** year), 2),
        })

        for month in range(12):
            if year >= data.retirement_start_year:
                inflation_multiplier = (1 + annual_inflation) ** year
                adjusted_withdrawal = data.monthly_withdrawal * inflation_multiplier
                portfolio -= adjusted_withdrawal
            portfolio *= (1 + monthly_return)

            if portfolio <= 0 and depletion_year is None:
                depletion_year = year
                portfolio = 0
                break

    return {
        "results": results,
        "ending_balance": round(portfolio, 2),
        "depletion_year": depletion_year,
        "success": depletion_year is None
    }