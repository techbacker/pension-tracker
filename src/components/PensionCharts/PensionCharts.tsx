import type { PensionData, PensionCalculation } from '../../utils/pensionCalculations/pensionCalculations'
import { formatCurrency } from '../../utils/pensionCalculations/pensionCalculations'

interface Props {
  data: PensionData
  calculation: PensionCalculation
}

export default function PensionCharts({ calculation }: Props) {

  const maxValue = Math.max(
    calculation.projectedPot,
    calculation.requiredPot,
    ...calculation.yearlyContributions.map(c => c.total)
  )

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Projected Pension Pot
          </h3>
          <p
            className={`text-2xl font-bold ${
              calculation.projectedPot >= calculation.requiredPot
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {formatCurrency(calculation.projectedPot)}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Required Pension Pot
          </h3>
          <p className="text-2xl font-bold text-blue-600">
            {formatCurrency(calculation.requiredPot)}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Pension Pot Growth
        </h3>
        <div className="space-y-2">
          {calculation.yearlyContributions.map((contribution, index) => {
            if (
              index % 5 !== 0 &&
              index !== calculation.yearlyContributions.length - 1
            ) {
              return null; // show every 5th year to avoid clutter
            }

            const percentage = (contribution.total / maxValue) * 100;

            return (
              <div
                key={contribution.year}
                className="flex items-center space-x-4"
              >
                <div className="w-12 text-sm text-gray-600">
                  {contribution.year}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                  <div
                    className="bg-blue-500 h-6 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-end pr-2">
                    <span className="text-xs font-medium text-grey">
                      {formatCurrency(contribution.total)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Post-Retirement Pension Remaining
        </h3>
        <div className="space-y-2">
          {calculation.postRetirementValues.map((retirement, index) => {
            if (
              index % 3 !== 0 &&
              index !== calculation.postRetirementValues.length - 1
            ) {
              return null; // Show every 3rd year
            }

            const percentage =
              calculation.projectedPot > 0
                ? (retirement.remaining / calculation.projectedPot) * 100
                : 0;

            return (
              <div
                key={retirement.year}
                className="flex items-center space-x-4"
              >
                <div className="w-12 text-sm text-gray-600">
                  {retirement.year}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                  <div
                    className={`h-6 rounded-full transition-all duration-300 ${
                      retirement.remaining > 0 ? "bg-green-500" : "bg-red-500"
                    }`}
                    style={{ width: `${Math.max(percentage, 5)}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-end pr-2">
                    <span className="text-xs font-medium text-grey">
                      {formatCurrency(retirement.remaining)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Target vs Projected Comparison
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Required Pot</span>
              <span>{formatCurrency(calculation.requiredPot)}</span>
            </div>
            <div className="bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-500 h-4 rounded-full"
                style={{
                  width: `${(calculation.requiredPot / maxValue) * 100}%`,
                }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Projected Pot</span>
              <span>{formatCurrency(calculation.projectedPot)}</span>
            </div>
            <div className="bg-gray-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full ${
                  calculation.projectedPot >= calculation.requiredPot
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
                style={{
                  width: `${(calculation.projectedPot / maxValue) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-4 p-3 rounded-md bg-gray-50">
            <p className="text-sm text-gray-700">
              {calculation.projectedPot >= calculation.requiredPot ? (
                <span className="text-green-700 font-medium">
                  ✅ You're on track! Your projected pot exceeds your target by{" "}
                  {formatCurrency(
                    calculation.projectedPot - calculation.requiredPot
                  )}
                </span>
              ) : (
                <span className="text-red-700 font-medium">
                  ⚠️ Shortfall: You need an additional{" "}
                  {formatCurrency(
                    calculation.requiredPot - calculation.projectedPot
                  )}{" "}
                  to meet your retirement income goal
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
      
    </div>
  );
}