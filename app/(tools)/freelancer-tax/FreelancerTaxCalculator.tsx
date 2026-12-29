'use client'

import { useState } from 'react'

type Rate = 'legacy' | '2027'
const RATES = {
  legacy: { national: 0.03, nationalLabel: '3%', localLabel: '0.3%', totalLabel: '3.3%' },
  '2027': { national: 0.02, nationalLabel: '2%', localLabel: '0.2%', totalLabel: '2.2%' },
} as const

function estimateWithholding(gross: number, rate: Rate) {
  // 동일한 원 단위 내림 방식으로 두 지급 기준을 추정합니다.
  const withholdingTax = Math.floor(gross * RATES[rate].national)
  const localTax = Math.floor(withholdingTax * 0.1)
  const totalTax = withholdingTax + localTax
  return { grossIncome: gross, withholdingTax, localTax, totalTax, netIncome: gross - totalTax, rate }
}

export function FreelancerTaxCalculator() {
  const [income, setIncome] = useState('')
  const [rate, setRate] = useState<Rate | ''>('')
  const [result, setResult] = useState<ReturnType<typeof estimateWithholding> | null>(null)
  const [error, setError] = useState('')

  const calculate = () => {
    setResult(null)
    if (!rate) {
      setError('지급일과 소득 유형에 맞는 원천징수율을 선택해 주세요.')
      return
    }
    const gross = Number(income.replace(/,/g, ''))
    if (!Number.isSafeInteger(gross) || gross <= 0) {
      setError('0원보다 큰 올바른 지급액을 입력해 주세요.')
      return
    }
    setError('')
    setResult(estimateWithholding(gross, rate))
  }

  const fmt = (n: number) => n.toLocaleString('ko-KR')

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); calculate() }}>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-gray-700 mb-2">원천징수율 선택 (지방소득세 포함)</legend>
          <label className="flex gap-2 items-start rounded-lg border border-gray-300 p-3 text-sm">
            <input type="radio" name="withholding-rate" value="legacy" checked={rate === 'legacy'}
              onChange={() => { setRate('legacy'); setResult(null); setError('') }} className="mt-1" />
            <span><strong>3.3%</strong> · 2026년 12월 31일까지 지급분 또는 2027년 이후 3.3% 적용 예외</span>
          </label>
          <label className="flex gap-2 items-start rounded-lg border border-gray-300 p-3 text-sm">
            <input type="radio" name="withholding-rate" value="2027" checked={rate === '2027'}
              onChange={() => { setRate('2027'); setResult(null); setError('') }} className="mt-1" />
            <span><strong>2.2%</strong> · 2027년 1월 1일 이후 지급되는 일반 원천징수 대상 사업소득</span>
          </label>
          <p className="text-xs leading-relaxed text-gray-600">업무일·계약일이 아닌 지급일 기준입니다. 일부 의료보건 용역·보험모집·방문판매 등 법정 예외는 3.3%가 유지됩니다. 본인의 적용 유형을 확인하고 선택하세요.</p>
        </fieldset>
        <div>
          <label htmlFor="freelancer-gross" className="block text-sm font-medium text-gray-700 mb-1">지급액 (원, 원천징수 전)</label>
          <input
            id="freelancer-gross"
            type="text"
            inputMode="numeric"
            value={income}
            onChange={(e) => {
              setIncome(e.target.value.replace(/[^0-9,]/g, ''))
              setResult(null)
              setError('')
            }}
            placeholder="예: 3,000,000"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
        >
          계산하기
        </button>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        {result && (
          <div className="mt-6 space-y-4" aria-live="polite">
            <div className="bg-emerald-50 rounded-lg p-4">
              <p className="text-sm text-emerald-600 mb-1">원천징수 후 예상 지급액</p>
              <p className="text-3xl font-bold text-emerald-700 break-all">{fmt(result.netIncome)}원</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500 mb-1">소득세 ({RATES[result.rate].nationalLabel})</p>
                <p className="text-lg font-semibold text-gray-900 break-all">-{fmt(result.withholdingTax)}원</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500 mb-1">지방소득세 ({RATES[result.rate].localLabel})</p>
                <p className="text-lg font-semibold text-gray-900 break-all">-{fmt(result.localTax)}원</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">총 원천징수액 ({RATES[result.rate].totalLabel})</p>
              <p className="text-lg font-semibold text-red-600 break-all">-{fmt(result.totalTax)}원</p>
            </div>
          </div>
        )}
        <p className="text-xs text-gray-500 leading-relaxed">각 세액을 원 단위로 내림한 단순 추정치입니다. 실제 징수액은 끝수 처리 및 소득별 규정에 따라 다를 수 있으며, 최종 종합소득세나 환급액을 계산하지 않습니다.</p>
      </form>
    </div>
  )
}
