import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import userEvent from '@testing-library/user-event'
import PensionForm from './PensionForm'
import type { PensionData } from '../../utils/pensionCalculations/pensionCalculations'

const mockPensionData: PensionData = {
  desiredAnnualIncome: 16000,
  employerMonthlyContribution: 200,
  personalMonthlyContribution: 100,
  retirementAge: 65,
  currentPensionPots: 0
}

describe('PensionForm', () => {
  const mockOnChange = jest.fn()

  beforeEach(() => {
    mockOnChange.mockClear()
  })

  it('renders all form fields with correct labels', () => {
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    expect(
      screen.getByText(/Annual Income in Retirement/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Employer Monthly Contribution/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Personal Monthly Contribution/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Retirement Age/i)).toBeInTheDocument();
    expect(screen.getByText(/Current Pension Pots/i)).toBeInTheDocument();
  })

  it('displays current values in input fields', () => {
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    expect(screen.getByDisplayValue('16000')).toBeInTheDocument()
    expect(screen.getByDisplayValue('200')).toBeInTheDocument()
    expect(screen.getByDisplayValue('100')).toBeInTheDocument()
    expect(screen.getByDisplayValue('65')).toBeInTheDocument()
    expect(screen.getByDisplayValue('0')).toBeInTheDocument()
  })

  it("calls onChange when desired annual income is modified", async () => {
    const user = userEvent.setup();
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />);
    
    const incomeInput = screen.getByTestId("desiredAnnualIncomeInput");
    await user.clear(incomeInput);
    await user.type(incomeInput, "20000");

    expect(mockOnChange).toHaveBeenCalledWith({
      ...mockPensionData,
      desiredAnnualIncome: 20000,
    });
  });

  it('calls onChange when employer contribution is modified', async () => {
    const user = userEvent.setup()
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    const employerInput = screen.getByTestId(
      "employerMonthlyContributionInput"
    );
    await user.clear(employerInput)
    await user.type(employerInput, '250')

    expect(mockOnChange).toHaveBeenCalledWith({
      ...mockPensionData,
      employerMonthlyContribution: 250
    })
  })

  it('calls onChange when personal contribution is modified', async () => {
    const user = userEvent.setup()
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    const personalInput = screen.getByTestId(
      "personalMonthlyContributionInput"
    );
    await user.clear(personalInput)
    await user.type(personalInput, '150')

    expect(mockOnChange).toHaveBeenCalledWith({
      ...mockPensionData,
      personalMonthlyContribution: 150
    })
  })

  it('calls onChange when retirement age is modified', async () => {
    const user = userEvent.setup()
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    const retirementAgeInput = screen.getByTestId("retirementAgeInput");
    await user.clear(retirementAgeInput)
    await user.type(retirementAgeInput, '67')

    expect(mockOnChange).toHaveBeenCalledWith({
      ...mockPensionData,
      retirementAge: 67
    })
  })

  it('calls onChange when current pension pots is modified', async () => {
    const user = userEvent.setup()
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    const currentPensionInput = screen.getByTestId("currentPensionPotsInput");
    await user.clear(currentPensionInput)
    await user.type(currentPensionInput, '50000')

    expect(mockOnChange).toHaveBeenCalledWith({
      ...mockPensionData,
      currentPensionPots: 50000
    })
  })

  it("handles invalid input gracefully", async () => {
    const user = userEvent.setup();
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />);

    const incomeInput = screen.getByTestId("desiredAnnualIncomeInput");
    await user.clear(incomeInput);
    await user.type(incomeInput, "abc");

    expect(mockOnChange).toHaveBeenCalledWith({
      ...mockPensionData,
      desiredAnnualIncome: 0,
    });
  });

  it('displays assumptions information', () => {
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    expect(screen.getByText(/assumptions:/i)).toBeInTheDocument()
    expect(screen.getByText(/annual interest rate: 4.9%/i)).toBeInTheDocument()
    expect(screen.getByText(/career starts at age 25/i)).toBeInTheDocument()
    expect(screen.getByText(/life expectancy: 81 years/i)).toBeInTheDocument()
  })

  it('has proper form validation attributes', () => {
    render(<PensionForm data={mockPensionData} onChange={mockOnChange} />)

    const retirementAgeInput = screen.getByTestId("retirementAgeInput")
    expect(retirementAgeInput).toHaveAttribute('min', '25')
    expect(retirementAgeInput).toHaveAttribute('max', '81')
  })
})