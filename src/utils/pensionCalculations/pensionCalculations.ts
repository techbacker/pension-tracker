export interface PensionData {
  desiredAnnualIncome: number
  employerMonthlyContribution: number
  personalMonthlyContribution: number
  retirementAge: number
  currentPensionPots: number
}

export interface PensionComposition {
  futureValueOfCurrentPot: number;
  futureValueOfPersonalContributions: number;
  futureValueOfEmployerContributions: number;
  normalizationFactor: number;
}

export interface PensionCalculation {
  projectedPot: number;
  requiredPot: number;
  yearlyContributions: { year: number; total: number }[];
  postRetirementValues: { year: number; remaining: number }[];
  monthlyContribution: number;
  annualContribution: number;
  yearsToRetirement: number;
  totalContribution: number;
  projectedAnnualIncome: number;
  projectedShortFall: number;
  projectedSurplus: number;
}

export const STARTING_AGE = 25
export const LIFE_EXPECTANCY = 81
export const ANNUAL_INTEREST_RATE = 0.049

export function calculatePension(data: PensionData): PensionCalculation {
  const yearsToRetirement = data.retirementAge - STARTING_AGE
  const monthlyContribution = data.employerMonthlyContribution + data.personalMonthlyContribution
  const annualContribution = monthlyContribution * 12
  
  let projectedPot = data.currentPensionPots
  const yearlyContributions = []
  
  // calculate compound interest
  for (let year = 0; year < yearsToRetirement; year++) {
    projectedPot = (projectedPot + annualContribution) * (1 + ANNUAL_INTEREST_RATE)
    yearlyContributions.push({
      year: STARTING_AGE + year,
      total: projectedPot
    })
  }
  
  // calculate required pot for desired income
  const yearsInRetirement = LIFE_EXPECTANCY - data.retirementAge
  const requiredPot = data.desiredAnnualIncome * yearsInRetirement
  
  // calculate post retirement drawdown
  const postRetirementValues = []
  let remainingPot = projectedPot
  
  for (let year = 0; year < yearsInRetirement; year++) {
    remainingPot = Math.max(0, remainingPot - data.desiredAnnualIncome)
    postRetirementValues.push({
      year: data.retirementAge + year,
      remaining: remainingPot
    })
  }

  const totalContribution = (annualContribution * yearsToRetirement) + data.currentPensionPots;
  
  const projectedAnnualIncome = projectedPot / (LIFE_EXPECTANCY - data.retirementAge);
  const projectedShortFall = projectedPot < requiredPot ? requiredPot - projectedPot : 0;
  const projectedSurplus = projectedPot > requiredPot ? projectedPot - requiredPot : 0;

  return {
    projectedPot,
    requiredPot,
    yearlyContributions,
    postRetirementValues,
    monthlyContribution,
    annualContribution,
    yearsToRetirement,
    totalContribution,
    projectedAnnualIncome,
    projectedShortFall,
    projectedSurplus
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0
  }).format(amount)
}