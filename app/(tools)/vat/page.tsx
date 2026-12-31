
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import type { Metadata } from 'next'
import { VatCalculator } from './VatCalculator'
import { YouTubeSection } from '@/features/youtube/components/YouTubeSection'
import { RelatedTools } from '@/components/RelatedTools'
import { FaqSection } from '@/components/FaqSection'
import { ToolGuide } from '@/components/ToolGuide'

const VAT_GUIDE = [
  { h: '부가가치세(VAT)란?', p: ['부가가치세는 상품·서비스 거래 단계에서 만들어지는 부가가치에 부과되는 세금으로, 일반과세 기준 세율은 10%입니다. 최종 소비자가 부담하고 사업자가 대신 신고·납부합니다.'] },
  { h: '공급가액과 합계금액', p: ['공급가액은 부가세를 뺀 순수 금액이고, 합계금액은 공급가액에 부가세 10%를 더한 금액입니다. 본 계산기는 공급가액→합계, 합계→공급가액 양방향으로 계산할 수 있어 견적서·세금계산서 작성에 편리합니다.'] },
  { h: '신고와 간이과세', p: ['일반과세자는 보통 반기마다 부가세를 신고합니다. 간이과세자는 업종별 부가가치율을 적용해 실제 부담이 더 낮습니다.'] },
  { h: '주의사항', p: ['본 계산기는 일반과세 10% 기준입니다. 영세율·면세 대상이나 간이과세는 별도 기준이 적용됩니다.'] },
]

const VAT_FAQ = [
  { q: '부가가치세는 얼마인가요?', a: '일반과세 기준 공급가액의 10%입니다.' },
  { q: '공급가액과 합계금액의 차이는?', a: '공급가액은 부가세를 뺀 금액, 합계금액은 공급가액 + 부가세입니다. 본 계산기는 양방향(공급가액→합계, 합계→공급가액) 계산을 지원합니다.' },
  { q: '간이과세자도 10%인가요?', a: '간이과세자는 업종별 부가가치율을 적용해 실제 부담이 더 낮습니다. 본 계산기는 일반과세 기준입니다.' },
]

export const metadata: Metadata = {
  alternates: { canonical: '/vat' },
  title: '부가세(VAT) 계산기 - ontools',
  description:
    '공급가액에서 부가세와 합계를 계산하거나, 합계금액에서 공급가액과 부가세를 역산합니다. 10% 일반세율, 영세율(0%) 지원.',
  keywords: [
    '부가세계산기',
    'VAT계산기',
    '부가가치세',
    '공급가액',
    '부가세역산',
    '세금계산서',
    '부가세10%',
    '영세율',
    '부가세신고',
  ],
  openGraph: {
    title: '부가세(VAT) 계산기 - ontools',
    description: '부가세 계산 및 역산을 간편하게 하세요.',
    url: 'https://ontools.co.kr/vat',
    siteName: 'ontools',
    type: 'website',
  },
}

export default function VatPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <SiteHeader />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">홈</Link>
          {' > '}
          <span className="text-foreground">금융</span>
          {' > '}
          <span className="text-foreground font-medium">부가세(VAT) 계산기</span>
        </div>

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">부가세(VAT) 계산기</h1>
          <p className="text-muted-foreground">
            공급가액에서 부가세를 계산하거나, 합계금액에서 공급가액을 역산하세요.
          </p>
        </div>

        {/* Calculator + SEO Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <VatCalculator />
            <div className="mt-10 space-y-10">
              <YouTubeSection category="vat" />
            </div>
          </div>

          <aside className="space-y-6">
            {/* 부가세 신고 기간 */}
            <section className="bg-[#F2EEE6] rounded-xl border border-gray-200/70 p-6">
              <h2 className="text-xl font-bold mb-4">부가세 신고 기간</h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">일반과세자</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          <th className="text-left py-1.5 pr-3 font-semibold">구분</th>
                          <th className="text-left py-1.5 font-semibold">과세기간</th>
                          <th className="text-right py-1.5 font-semibold">신고기한</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-1.5 pr-3">1기 확정</td>
                          <td className="py-1.5">1~6월</td>
                          <td className="py-1.5 text-right font-medium">7/25</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 pr-3">2기 확정</td>
                          <td className="py-1.5">7~12월</td>
                          <td className="py-1.5 text-right font-medium">1/25</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-1">예정신고(4/25, 10/25)는 법인 또는 직전기 납부세액 기준 개인사업자 대상입니다.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">간이과세자</h3>
                  <p>연 1회 신고. 과세기간 1~12월, 신고기한 다음 해 1월 25일까지.</p>
                </div>
              </div>
            </section>

            {/* 간이과세자 vs 일반과세자 */}
            <section className="bg-[#F2EEE6] rounded-xl border border-gray-200/70 p-6">
              <h2 className="text-xl font-bold mb-4">간이과세자 vs 일반과세자</h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-1.5 pr-2 font-semibold">구분</th>
                        <th className="text-left py-1.5 px-1 font-semibold text-xs">일반</th>
                        <th className="text-left py-1.5 pl-1 font-semibold text-xs">간이</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="py-1.5 pr-2">매출 기준</td>
                        <td className="py-1.5 px-1 text-xs">제한 없음</td>
                        <td className="py-1.5 pl-1 text-xs">연 1.04억 미만</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 pr-2">세금계산서</td>
                        <td className="py-1.5 px-1 text-xs">발행 의무</td>
                        <td className="py-1.5 pl-1 text-xs">4,800만 이상 발행</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 pr-2">세율</td>
                        <td className="py-1.5 px-1 text-xs">10%</td>
                        <td className="py-1.5 pl-1 text-xs">1.5~4%</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 pr-2">매입세액공제</td>
                        <td className="py-1.5 px-1 text-xs">전액 공제</td>
                        <td className="py-1.5 pl-1 text-xs">업종별 0.5% 공제</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 pr-2">신고 횟수</td>
                        <td className="py-1.5 px-1 text-xs">연 2회</td>
                        <td className="py-1.5 pl-1 text-xs">연 1회</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>연 매출 4,800만원 미만 간이과세자는 부가세 납부 면제 (신고는 필요).</p>
              </div>
            </section>

            {/* 매입세액공제 */}
            <section className="bg-[#F2EEE6] rounded-xl border border-gray-200/70 p-6">
              <h2 className="text-xl font-bold mb-4">매입세액공제 안내</h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">공제 원리</h3>
                  <p className="bg-gray-50 rounded-lg px-3 py-2 font-mono text-xs">
                    납부세액 = 매출세액 - 매입세액
                  </p>
                  <p className="mt-1">사업과 관련하여 발생한 매입에 대해 부담한 부가세를 매출세액에서 차감합니다.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">공제 가능</h3>
                  <p>세금계산서·신용카드·현금영수증으로 증빙된 사업용 매입. 원재료, 사무용품, 임차료, 차량유지비 등.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">공제 불가</h3>
                  <p>비영업용 소형승용차, 접대비, 사업과 무관한 지출, 간이영수증(3만원 초과), 면세 매입.</p>
                </div>
              </div>
            </section>

            {/* 전자세금계산서 */}
            <section className="bg-[#F2EEE6] rounded-xl border border-gray-200/70 p-6">
              <h2 className="text-xl font-bold mb-4">전자세금계산서 발행</h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">의무 발급 대상</h3>
                  <p>
                    법인사업자와 직전 연도 사업장별 과세·면세 공급가액 합계가 8천만 원 이상인 개인사업자는 전자세금계산서 의무 발급 대상입니다.
                    개인사업자는 정기신고 기준으로 해당 금액을 충족한 해의 다음 해 7월 1일부터 의무가 적용되며, 이후 공급가액이 기준 아래로 내려가도 의무가 계속됩니다.
                    수정신고·결정·경정으로 기준을 넘긴 경우에는 시작 시기가 다를 수 있습니다.
                  </p>
                  <p className="mt-1">
                    <a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7787&amp;mi=2461" className="underline">국세청 의무 발급 대상·시기 안내</a>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">발급 시기와 가산세</h3>
                  <p>
                    세금계산서는 원칙적으로 재화나 용역의 공급시기에 발급합니다.
                    월합계 세금계산서 등 법에서 정한 경우에는 공급일이 속하는 달의 다음 달 10일까지 발급할 수 있습니다.
                    2027년 1월 1일부터 그 10일이 토요일·일요일, 공휴일(대체공휴일 포함) 또는 노동절이면 다음 영업일까지입니다.
                    법정 발급시기를 넘겼더라도 공급시기가 속하는 과세기간의 부가가치세 확정신고기한까지 발급하면 발급자에게 공급가액의 1%, 그 기한까지 발급하지 않으면 원칙적으로 2%의 가산세가 적용됩니다.
                  </p>
                  <p className="mt-1">
                    <a href="https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=292755" className="underline">부가가치세법 제34조</a>
                    {' · '}
                    <a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7786&amp;mi=2464" className="underline">국세청 가산세 안내</a>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">발행 방법</h3>
                  <p>국세청 홈택스(hometax.go.kr), 전자세금계산서 ASP, ERP 시스템을 통해 발행 가능합니다. 공인인증서 또는 보안카드 필요.</p>
                </div>
              </div>
            </section>
          </aside>
        </div>
        <ToolGuide sections={VAT_GUIDE} />
        <FaqSection items={VAT_FAQ} />
        <RelatedTools current="/vat" />
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  )
}
