import { useState, useEffect } from 'react'
import type { PensionData } from '../../utils/pensionCalculations/pensionCalculations'

interface Props {
  data: PensionData
  onChange: (data: PensionData) => void
}

export default function PensionForm({ data, onChange }: Props) {
  const [formData, setFormData] = useState<PensionData>(data)

  useEffect(() => {
    onChange(formData)
  }, [formData, onChange])

  const handleChange = (field: keyof PensionData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = parseFloat(event.target.value) || 0
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Pension Details</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Annual Income in Retirement (£)
          </label>
          <input
            type="number"
            value={formData.desiredAnnualIncome}
            onChange={handleChange("desiredAnnualIncome")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            data-testid="desiredAnnualIncomeInput"
            placeholder="16000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Employer Monthly Contribution (£)
          </label>
          <input
            type="number"
            value={formData.employerMonthlyContribution}
            onChange={handleChange("employerMonthlyContribution")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            data-testid="employerMonthlyContributionInput"
            placeholder="200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Personal Monthly Contribution (£)
          </label>
          <input
            type="number"
            value={formData.personalMonthlyContribution}
            onChange={handleChange("personalMonthlyContribution")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            data-testid="personalMonthlyContributionInput"
            placeholder="100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Retirement Age
          </label>
          <input
            type="number"
            value={formData.retirementAge}
            onChange={handleChange("retirementAge")}
            min="25"
            max="81"
            data-testid="retirementAgeInput"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="65"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Pension Pots (£)
          </label>
          <input
            type="number"
            data-testid="currentPensionPotsInput"
            value={formData.currentPensionPots}
            onChange={handleChange("currentPensionPots")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
          />
          <p className="text-sm text-gray-500 mt-1">
            Any existing pension savings you already have
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-md">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Assumptions:</h3>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Annual interest rate: 4.9%</li>
          <li>• Career starts at age 25</li>
          <li>• Life expectancy: 81 years</li>
          <li>• Contributions remain constant until retirement</li>
        </ul>
      </div>
    </div>
  );
}