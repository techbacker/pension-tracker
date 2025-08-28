import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import SummaryPanel from './SummaryPanel'
import type { PensionData, PensionCalculation } from '../../utils/pensionCalculations/pensionCalculations'

const mockPensionData: PensionData = {
  desiredAnnualIncome: 16000,
  employerMonthlyContribution: 200,
  personalMonthlyContribution: 100,
  retirementAge: 65,
  currentPensionPots: 10000
}

const mockCalculationSurplus: PensionCalculation = {
  projectedPot: 300000,
  requiredPot: 256000, // 16000 * 16 years
  yearlyContributions: [
    { year: 25, total: 50000 },
    { year: 30, total: 100000 },
    { year: 40, total: 200000 }
  ],
  postRetirementValues: [
    { year: 65, remaining: 284000 },
    { year: 70, remaining: 204000 },
    { year: 75, remaining: 124000 }
  ],
  monthlyContribution: 300,
  annualContribution: 3600,
  yearsToRetirement: 40,
  totalContribution: 154000,
  projectedAnnualIncome: 18750,
  projectedShortFall: 0,
  projectedSurplus: 44000
}

const mockCalculationShortfall: PensionCalculation = {
  projectedPot: 200000,
  requiredPot: 256000,
  yearlyContributions: [
    { year: 25, total: 40000 },
    { year: 30, total: 80000 },
    { year: 40, total: 150000 }
  ],
  postRetirementValues: [
    { year: 65, remaining: 184000 },
    { year: 70, remaining: 104000 },
    { year: 75, remaining: 24000 }
  ],
  monthlyContribution: 300,
  annualContribution: 3600,
  yearsToRetirement: 40,
  totalContribution: 154000,
  projectedAnnualIncome: 12500,
  projectedShortFall: 56000,
  projectedSurplus: 0
}

describe('SummaryPanel', () => {
  it('renders the main title', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    expect(screen.getByText('Pension Summary')).toBeInTheDocument()
  })

  it('displays what you have section correctly', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    expect(screen.getByText('What You Have')).toBeInTheDocument()
    expect(screen.getByText('Current Pension Pots')).toBeInTheDocument()
    expect(screen.getByText('£10,000')).toBeInTheDocument()
    expect(screen.getByText('Monthly Contributions')).toBeInTheDocument()
    expect(screen.getByText('£300')).toBeInTheDocument() // 200 + 100
    expect(screen.getByText('Annual Contributions')).toBeInTheDocument()
    expect(screen.getByText('£3,850')).toBeInTheDocument() // totalContribution / yearsToRetirement = 154000 / 40 = 3850
  })

  it('displays what you will have section with projected pot', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    expect(screen.getByText('What You\'ll Have')).toBeInTheDocument()
    expect(screen.getByText('Projected Pension Pot')).toBeInTheDocument()
    expect(screen.getByText('£300,000')).toBeInTheDocument()
    expect(screen.getByText('Annual Income')).toBeInTheDocument()
    expect(screen.getByText('£18,750')).toBeInTheDocument()
  })

  it('displays what you need section correctly', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    expect(screen.getByText('What You Need')).toBeInTheDocument()
    expect(screen.getByText('Required Pension Pot')).toBeInTheDocument()
    expect(screen.getByText('£256,000')).toBeInTheDocument()
    expect(screen.getByText('For Annual Income')).toBeInTheDocument()
    expect(screen.getByText('£16,000')).toBeInTheDocument()
  })

  it('shows success message when on track (surplus)', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    expect(screen.getByText(/on track!/i)).toBeInTheDocument()
    expect(screen.getByText(/surplus: £44,000/i)).toBeInTheDocument()
    expect(screen.getByText(/exceed your retirement income goal/i)).toBeInTheDocument()
  })

  it('shows warning message when not on track (shortfall)', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationShortfall} />)
    
    expect(screen.getByText(/shortfall: £56,000/i)).toBeInTheDocument()
    expect(screen.getByText(/may need to increase contributions/i)).toBeInTheDocument()
  })

  it('applies correct styling for surplus scenario', () => {
    const { container } = render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    const statusBanner = container.querySelector('.bg-green-50.border-green-200')
    expect(statusBanner).toBeInTheDocument()
    expect(statusBanner).toHaveClass('bg-green-50', 'border-green-200')
  })

  it('applies correct styling for shortfall scenario', () => {
    const { container } = render(<SummaryPanel data={mockPensionData} calculation={mockCalculationShortfall} />)
    
    const statusBanner = container.querySelector(
      ".bg-red-50.border-red-200"
    );
    expect(statusBanner).toBeInTheDocument();
    expect(statusBanner).toHaveClass('bg-red-50', 'border-red-200')
  })

  it('calculates total contributions correctly', () => {
    const dataWithHighContributions: PensionData = {
      ...mockPensionData,
      employerMonthlyContribution: 400,
      personalMonthlyContribution: 300,
      retirementAge: 67
    }
    
    const highContributionCalculation: PensionCalculation = {
      ...mockCalculationSurplus,
      monthlyContribution: 700,
      annualContribution: 8400,
      yearsToRetirement: 42,
      totalContribution: 362800
    }
    
    render(<SummaryPanel data={dataWithHighContributions} calculation={highContributionCalculation} />)
    
    // monthly: 400 + 300 = 700
    expect(screen.getByText('£700')).toBeInTheDocument()
    
    // years to retirement: 67 - 25 = 42
    // total contributions: (700 * 12 * 42) + 10000 = 362,800
    expect(screen.getByText(/Total contributions over/i)).toBeInTheDocument()
    expect(screen.getByText(/42/)).toBeInTheDocument()
    expect(screen.getByText(/years:/i)).toBeInTheDocument()
    expect(screen.getByText(/£362,800/)).toBeInTheDocument();
  })

  it('shows years in retirement correctly', () => {
    const earlyRetirement: PensionData = {
      ...mockPensionData,
      retirementAge: 60
    }
    
    render(<SummaryPanel data={earlyRetirement} calculation={mockCalculationSurplus} />)
    
    // years in retirement: 81 - 60 = 21
    expect(screen.getByText(/over 21 years of retirement/i)).toBeInTheDocument()
  })

  it('handles zero current pension pots', () => {
    const noPensionData: PensionData = {
      ...mockPensionData,
      currentPensionPots: 0
    }
    
    render(<SummaryPanel data={noPensionData} calculation={mockCalculationSurplus} />)
    
    expect(screen.getByText('£0')).toBeInTheDocument()
  })

  it('displays growth from interest calculation', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    // Should calculate and show growth from interest
    expect(screen.getByText('Growth from Interest')).toBeInTheDocument()
    // Growth = projectedPot - totalContribution = 300000 - 154000 = 146000
    expect(screen.getByText('£146,000')).toBeInTheDocument()
  })

  it('shows compound interest information', () => {
    render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
    
    expect(screen.getByText('At 4.9% annual compound interest')).toBeInTheDocument()
  })

  describe('responsive layout', () => {
    it('uses responsive grid classes', () => {
      const { container } = render(<SummaryPanel data={mockPensionData} calculation={mockCalculationSurplus} />)
      
      const gridContainer = container.querySelector('.grid')
      expect(gridContainer).toHaveClass('grid-cols-1', 'md:grid-cols-3')
    })
  })
})