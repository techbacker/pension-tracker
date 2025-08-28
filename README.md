# Pension Tracker

A React based retirement planning tool that helps users visualize their
pension savings and retirement income projections.

<img src="public/Retirement-Planner-desktop.png">

## Features

- **Pension Input Form**: Enter income goals, contributions, and retirement
age
- **Visual Charts**: See pension growth and post retirement drawdown
- **Summary Dashboard**: Compare projected vs required pension pots
- **Real-time Calculations**: 4.9% compound interest calculations
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Testing**: Jest, React Testing Library
- **Linting**: ESLint

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Then go to the local app: http://localhost:5173


# Build for production
npm run build
# And it will create a production bundle inside `dist` folder

# Run tests
npm test
npm run test:watch
npm run test:coverage
```

## Usage

1. Enter your desired annual retirement income
2. Add employer and personal monthly contributions
3. Set your target retirement age
4. View projections and recommendations

## Assumptions

- Career starts at age 25 and assumes employment from age 25 until retirement with no career breaks
- Life expectancy: 81 years, fixed at 81 years regardless of demographics or health factors
- Annual interest rate: 4.9%: static rate
- Contributions remain constant until retirement

## Financial Limitations

- Fixed interest rate: uses static 4.9% annual return and ignore market volatility and economic cycle
- No inflation adjustment: Doesn't account for inflation impact on purchasing power over time
- Simplified tax treatment: Ignores tax implications, pension relief and withdrawal tax rates
- Missing fees: Doesn't count on management fee

## Technical Limitations

- Client side only. No backend integration for data storage or advanced calculations
- Limited validation: Basic from validation without comprehensive error handling
- No export features: can't save or export results to PDF/Excel
- No authentication to allow user to login
- Limited chart features because implemented by basic CSS (Tailwind CSS) and HTML
- Need to add e2e tests for critical paths1
_ Not able to build the visual representation of how their current pension pots contribute to their desired pension total due to time limitation