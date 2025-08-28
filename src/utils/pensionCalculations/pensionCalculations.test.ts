import { calculatePension, formatCurrency, type PensionData } from './pensionCalculations'

describe('pensionCalculations', () => {
  const mockPensionData: PensionData = {
    desiredAnnualIncome: 16000,
    employerMonthlyContribution: 200,
    personalMonthlyContribution: 100,
    retirementAge: 65,
    currentPensionPots: 10000
  }

  describe('calculatePension', () => {
    it('should calculate projected pension pot with compound interest', () => {
      const result = calculatePension(mockPensionData)
      
      expect(result.projectedPot).toBeGreaterThan(mockPensionData.currentPensionPots)
      expect(result.projectedPot).toBeGreaterThan(0)
    })

    it('should calculate required pension pot correctly', () => {
      const result = calculatePension(mockPensionData)
      const yearsInRetirement = 81 - mockPensionData.retirementAge // 16 years
      const expectedRequiredPot = mockPensionData.desiredAnnualIncome * yearsInRetirement
      
      expect(result.requiredPot).toBe(expectedRequiredPot) // 16000 * 16 = 256000
    })

    it('should generate yearly contribution data', () => {
      const result = calculatePension(mockPensionData)
      const yearsToRetirement = mockPensionData.retirementAge - 25 // 40 years
      
      expect(result.yearlyContributions).toHaveLength(yearsToRetirement)
      expect(result.yearlyContributions[0].year).toBe(25)
      expect(result.yearlyContributions[yearsToRetirement - 1].year).toBe(64)
    })

    it('should calculate post-retirement drawdown', () => {
      const result = calculatePension(mockPensionData)
      const yearsInRetirement = 81 - mockPensionData.retirementAge
      
      expect(result.postRetirementValues).toHaveLength(yearsInRetirement)
      expect(result.postRetirementValues[0].year).toBe(mockPensionData.retirementAge)
      expect(result.postRetirementValues[0].remaining).toBeLessThan(result.projectedPot)
    })

    it('should handle zero contributions', () => {
      const zeroContributionData: PensionData = {
        ...mockPensionData,
        employerMonthlyContribution: 0,
        personalMonthlyContribution: 0
      }
      
      const result = calculatePension(zeroContributionData)
      
      expect(result.projectedPot).toBeGreaterThan(0) // should still have current pot growing with interest
    })

    it('should handle different retirement ages', () => {
      const earlyRetirement: PensionData = {
        ...mockPensionData,
        retirementAge: 55
      }
      
      const lateRetirement: PensionData = {
        ...mockPensionData,
        retirementAge: 70
      }
      
      const earlyResult = calculatePension(earlyRetirement)
      const lateResult = calculatePension(lateRetirement)
      
      // later retirement should have higher projected pot (more years of contributions)
      expect(lateResult.projectedPot).toBeGreaterThan(earlyResult.projectedPot)
      
      // early retirement should have higher required pot (more years in retirement)
      expect(earlyResult.requiredPot).toBeGreaterThan(lateResult.requiredPot)
    })

    it('should ensure drawdown never goes below zero', () => {
      const highIncomeData: PensionData = {
        ...mockPensionData,
        desiredAnnualIncome: 100000, // very high income that will exhaust the pot
      }
      
      const result = calculatePension(highIncomeData)
      
      result.postRetirementValues.forEach(retirement => {
        expect(retirement.remaining).toBeGreaterThanOrEqual(0)
      })
    })
  })

  describe('formatCurrency', () => {
    it('should format positive amounts correctly', () => {
      expect(formatCurrency(1000)).toBe('£1,000')
      expect(formatCurrency(16000)).toBe('£16,000')
      expect(formatCurrency(256000)).toBe('£256,000')
    })

    it('should format zero correctly', () => {
      expect(formatCurrency(0)).toBe('£0')
    })

    it('should format decimal amounts (rounded)', () => {
      expect(formatCurrency(1000.99)).toBe('£1,001')
      expect(formatCurrency(1000.49)).toBe('£1,000')
    })

    it('should handle large amounts', () => {
      expect(formatCurrency(1000000)).toBe('£1,000,000')
    })
  })

  describe('integration scenarios', () => {
    it('should calculate realistic pension scenario correctly', () => {
      const realisticData: PensionData = {
        desiredAnnualIncome: 25000,
        employerMonthlyContribution: 300,
        personalMonthlyContribution: 200,
        retirementAge: 67,
        currentPensionPots: 50000
      }
      
      const result = calculatePension(realisticData)
      
      // basic sanity checks
      expect(result.projectedPot).toBeGreaterThan(50000) // Should grow
      expect(result.requiredPot).toBe(25000 * (81 - 67)) // 350,000
      expect(result.yearlyContributions).toHaveLength(42) // 67 - 25
      expect(result.postRetirementValues).toHaveLength(14) // 81 - 67
    })

    it('should identify shortfall scenario', () => {
      const shortfallData: PensionData = {
        desiredAnnualIncome: 50000, // High income
        employerMonthlyContribution: 100, // Low contributions
        personalMonthlyContribution: 50,
        retirementAge: 60, // Early retirement
        currentPensionPots: 0
      }
      
      const result = calculatePension(shortfallData)
      
      // Should have shortfall (required > projected)
      expect(result.requiredPot).toBeGreaterThan(result.projectedPot)
    })

    it('should identify surplus scenario', () => {
      const surplusData: PensionData = {
        desiredAnnualIncome: 15000, // modest income
        employerMonthlyContribution: 500, // high contributions
        personalMonthlyContribution: 300,
        retirementAge: 68, // late retirement
        currentPensionPots: 100000
      }
      
      const result = calculatePension(surplusData)
      
      // should have surplus (projected > required)
      expect(result.projectedPot).toBeGreaterThan(result.requiredPot)
    })
  })
})