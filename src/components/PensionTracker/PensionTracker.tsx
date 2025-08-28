import { useCallback, useState } from 'react'
import PensionForm from '../PensionForm/PensionForm'
import PensionCharts from '../PensionCharts/PensionCharts'
import SummaryPanel from '../SummaryPenel/SummaryPanel'
import { calculatePension, type PensionData, type PensionCalculation } from '../../utils/pensionCalculations/pensionCalculations'

const DEFAULT_DESIRED_ANNUAL_INCOME = 16000;
const DEFAULT_EMPLOYER_MONTHLY_CONTRIBUTION = 200;
const DEFAULT_PENSONAL_MONTHLY_CONTRIBUTION = 100;
const DEFAULT_RETIREMENT_AGE = 65;
const DEFAULT_CURRENT_PENSION_POTS = 0;

export default function PensionTracker() {
  const [pensionData, setPensionData] = useState<PensionData>({
    desiredAnnualIncome: DEFAULT_DESIRED_ANNUAL_INCOME,
    employerMonthlyContribution: DEFAULT_EMPLOYER_MONTHLY_CONTRIBUTION,
    personalMonthlyContribution: DEFAULT_PENSONAL_MONTHLY_CONTRIBUTION,
    retirementAge: DEFAULT_RETIREMENT_AGE,
    currentPensionPots: DEFAULT_CURRENT_PENSION_POTS
  })

  const [calculation, setCalculation] = useState<PensionCalculation | null>(null)

  const handleDataChange = useCallback((data: PensionData) => {
    setPensionData(data);
    const calculatedPensionDate = calculatePension(data);
    setCalculation(calculatedPensionDate);
  }, [setPensionData]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 lg:order-1 order-2">
          {calculation && (
            <PensionCharts data={pensionData} calculation={calculation} />
          )}
        </div>
        <div className="lg:col-span-1 lg:order-2 order-1">
          <PensionForm data={pensionData} onChange={handleDataChange} />
        </div>
      </div>
      {calculation && (
        <SummaryPanel data={pensionData} calculation={calculation} />
      )}
    </div>
  );
}

