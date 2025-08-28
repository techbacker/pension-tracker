import type { PensionData, PensionCalculation } from '../../utils/pensionCalculations/pensionCalculations'
import { formatCurrency, LIFE_EXPECTANCY } from '../../utils/pensionCalculations/pensionCalculations'

interface Props {
  data: PensionData
  calculation: PensionCalculation
}

export default function SummaryPanel({ data, calculation }: Props) {
  const {
    totalContribution,
    yearsToRetirement,
    monthlyContribution,
    projectedAnnualIncome,
    projectedShortFall,
    projectedSurplus,
  } = calculation;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Pension Summary</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            What You Have
          </h3>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Current Pension Pots</p>
              <p className="text-xl font-bold text-blue-600">
                {formatCurrency(data.currentPensionPots)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Monthly Contributions</p>
              <p className="text-lg font-semibold text-blue-600">
                {formatCurrency(monthlyContribution)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Annual Contributions</p>
              <p className="text-lg font-semibold text-blue-600">
                {formatCurrency(totalContribution / yearsToRetirement)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">
                Total contributions over {yearsToRetirement} years:{" "}
                {formatCurrency(totalContribution)}
              </p>
            </div>
          </div>
        </div>

        <div
          className={`text-center p-4 rounded-lg ${
            calculation.projectedPot >= calculation.requiredPot
              ? "bg-green-50"
              : "bg-yellow-50"
          }`}
        >
          <h3
            className={`text-lg font-semibold mb-2 ${
              calculation.projectedPot >= calculation.requiredPot
                ? "text-green-800"
                : "text-yellow-800"
            }`}
          >
            What You'll Have
          </h3>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Projected Pension Pot</p>
              <p
                className={`text-2xl font-bold ${
                  calculation.projectedPot >= calculation.requiredPot
                    ? "text-green-600"
                    : "text-yellow-600"
                }`}
              >
                {formatCurrency(calculation.projectedPot)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Growth from Interest</p>
              <p
                className={`text-lg font-semibold ${
                  calculation.projectedPot >= calculation.requiredPot
                    ? "text-green-600"
                    : "text-yellow-600"
                }`}
              >
                {formatCurrency(calculation.projectedPot - totalContribution)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Annual Income</p>
              <p
                className={`text-lg font-semibold ${
                  calculation.projectedPot >= calculation.requiredPot
                    ? "text-green-600"
                    : "text-yellow-600"
                }`}
              >
                {formatCurrency(projectedAnnualIncome)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">
                At 4.9% annual compound interest
              </p>
            </div>
          </div>
        </div>

        <div className="text-center p-4 bg-purple-50 rounded-lg">
          <h3 className="text-lg font-semibold text-purple-800 mb-2">
            What You Need
          </h3>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Required Pension Pot</p>
              <p className="text-2xl font-bold text-purple-600">
                {formatCurrency(calculation.requiredPot)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">For Annual Income</p>
              <p className="text-lg font-semibold text-purple-600">
                {formatCurrency(data.desiredAnnualIncome)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">
                Over {81 - data.retirementAge} years of retirement
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`mt-6 p-4 rounded-lg text-center ${
          projectedShortFall > 0
            ? "bg-red-50 border border-red-200"
            : "bg-green-50 border border-green-200"
        }`}
      >
        {projectedShortFall > 0 ? (
          <div>
            <p className="text-red-800 font-semibold text-lg mb-1">
              ⚠️ Shortfall: {formatCurrency(projectedShortFall)}
            </p>
            <p className="text-red-700 text-sm">
              You may need to increase contributions or adjust retirement plans
            </p>
          </div>
        ) : (
          <div>
            <p className="text-green-800 font-semibold text-lg mb-1">
              ✅ On Track! Surplus: {formatCurrency(projectedSurplus)}
            </p>
            <p className="text-green-700 text-sm">
              You're projected to exceed your retirement income goal
            </p>
            <p className="text-green-700 text-sm">
              You could have {formatCurrency(projectedAnnualIncome)} per year
              from {data.retirementAge} to until the age of {LIFE_EXPECTANCY}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}