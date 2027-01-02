import { describe, expect, it } from 'vitest'
import { salaryInputSchema } from './schema'

const validInput = {
  annualSalary: 30_000_000,
  dependents: 0,
  hasDisability: false,
  monthlyNonTaxable: 0,
}

describe('salary input validation', () => {
  it('preserves valid inputs and the optional policy date', () => {
    expect(salaryInputSchema.parse(validInput)).toEqual(validInput)
    expect(salaryInputSchema.parse({ ...validInput, policyDate: '2026-07-01' })).toEqual({
      ...validInput,
      policyDate: '2026-07-01',
    })
    expect(salaryInputSchema.safeParse({ ...validInput, annualSalary: 0, dependents: 20 }).success).toBe(true)
  })

  it.each([
    [{ annualSalary: '30000000' }, 'annualSalary', '연봉을 숫자로 입력해주세요'],
    [{ annualSalary: -1 }, 'annualSalary', '연봉은 0원 이상이어야 합니다'],
    [{ annualSalary: 100_000_000_001 }, 'annualSalary', '연봉 입력값이 너무 큽니다 (1,000억원 이하)'],
    [{ dependents: '1' }, 'dependents', '부양가족 수를 숫자로 입력해주세요'],
    [{ dependents: 1.5 }, 'dependents', '부양가족 수는 정수로 입력해주세요'],
    [{ dependents: 21 }, 'dependents', '부양가족 수가 너무 많습니다 (20명 이하)'],
    [{ monthlyNonTaxable: '0' }, 'monthlyNonTaxable', '비과세액을 숫자로 입력해주세요'],
    [{ monthlyNonTaxable: -1 }, 'monthlyNonTaxable', '비과세액은 0원 이상이어야 합니다'],
    [{ monthlyNonTaxable: 3_000_000 }, 'monthlyNonTaxable', '비과세액(연 환산)이 연봉보다 클 수 없습니다'],
  ])('rejects invalid input %o with the existing Korean message', (change, field, message) => {
    const result = salaryInputSchema.safeParse({ ...validInput, ...change })
    expect(result.success).toBe(false)
    if (!result.success) expect(result.error.issues[0]).toMatchObject({ path: [field], message })
  })
})
