
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import type { Metadata } from 'next'
import { FreelancerTaxCalculator } from './FreelancerTaxCalculator'
import { YouTubeSection } from '@/features/youtube/components/YouTubeSection'
import { RelatedTools } from '@/components/RelatedTools'
import { FaqSection } from '@/components/FaqSection'
import { ToolGuide } from '@/components/ToolGuide'

const FREELANCER_GUIDE = [
  { h: '프리랜서 원천징수율: 3.3%와 2.2%', p: ['2026년까지 지급된 일반 원천징수 대상 사업소득에는 소득세 3%와 지방소득세 0.3%가 적용됩니다. 2027년 1월 1일 이후 지급되는 일반 원천징수 대상 사업소득은 소득세 2%와 지방소득세 0.2%로 변경됩니다. 지급일을 기준으로 합니다.', '법에서 정한 의료보건 용역, 보험모집, 방문·후원방문판매, 음료품 계약배달 판매 용역 등의 소득은 3.3%가 유지됩니다. 외국인 직업운동가의 일부 소득 등 별도 세율과 근로소득·기타소득·비거주자 사례는 이 계산기의 대상이 아닙니다.'] },
  { h: '원천징수하면 세금을 다 낸 걸까?', p: ['아닙니다. 일반적으로 원천징수액은 선납한 세금이며, 다음 해 5월 종합소득세 신고에서 실제 세액과 비교해 정산합니다. 공제 등을 반영한 최종 세액보다 미리 낸 세금이 많으면 환급받고, 적으면 추가 납부할 수 있습니다. 일부 사업소득은 별도 정산 규정이 적용됩니다.'] },
  { h: '경비 처리와 절세', p: ['업무에 쓴 비용(필요경비)을 증빙과 함께 인정받으면 과세 대상 소득이 줄어 세금이 줄거나 환급이 늘어납니다. 영수증·계좌내역 등 증빙을 잘 보관하세요.'] },
  { h: '주의사항', p: ['본 계산기는 원천징수 금액 계산용입니다. 최종 세액은 연간 총소득·경비·공제에 따라 달라집니다.'] },
  { h: '계산 예시: 지급액 300만 원', p: ['3.3%를 적용하면 소득세 90,000원과 지방소득세 9,000원으로 총 99,000원을 원천징수하고, 2,901,000원을 받는 것으로 추정됩니다.', '2027년 1월 1일 이후 지급되는 일반 원천징수 대상 사업소득에 2.2%를 적용하면 소득세 60,000원과 지방소득세 6,000원으로 총 66,000원을 원천징수하고, 2,934,000원을 받는 것으로 추정됩니다.', '지급 시점의 원천징수 차이는 33,000원입니다. 최종 세금이 그만큼 줄었다는 뜻은 아니며, 종합소득세 신고 시 실제 기납부세액을 반영합니다.'] },
  {"h":"프리랜서가 챙겨야 할 경비 증빙","p":["노트북·소프트웨어 구독·휴대폰 요금·교통비·작업 공간 임차료·관련 도서와 교육비가 대표적입니다. 사업용 계좌와 카드를 따로 쓰면 증빙 정리가 쉽고, 홈택스에 사업용 신용카드를 등록하면 자동으로 집계됩니다.","세금계산서나 현금영수증(지출증빙용)을 받아야 경비로 확실히 인정됩니다. 간이영수증은 3만 원 이하만 인정되고, 개인 간 이체는 계약서와 함께 있어야 합니다."]},
  {"h":"4대보험과 건강보험료","p":["프리랜서는 직장가입자가 아니므로 국민연금은 지역가입자로 소득의 9.5%(2026년)를 전액 본인이 냅니다. 건강보험도 지역가입자로 소득과 재산 기준으로 부과되어 월 10만~30만 원이 흔합니다.","수입이 적은 초기에는 국민연금 납부예외를 신청할 수 있고, 배우자가 직장가입자면 피부양자로 올라 건강보험료를 내지 않을 수 있습니다(연 소득 2,000만 원 이하 등 조건)."]},
  {"h":"사업자등록을 하면 달라지는 것","p":["사업자등록 의무와 원천징수 여부는 별도로 판단해야 합니다. 업종에 따라 부가세 과세·면세 여부와 세금계산서 발급 의무 등이 달라질 수 있으므로 국세청 안내를 확인하세요.","연 매출 1억 400만 원 미만이면 간이과세자로 부가세 부담이 작습니다. 다만 4,800만 원 미만 간이과세자는 세금계산서를 발급할 수 없어 기업 거래처에는 불리할 수 있습니다."]},
]

const FREELANCER_FAQ = [
  { q: '3.3%와 2.2%는 어떻게 다른가요?', a: '3.3%는 소득세 3%와 지방소득세 0.3%, 2.2%는 소득세 2%와 지방소득세 0.2%의 합계입니다. 2027년 1월 1일 이후 지급되는 일반 원천징수 대상 사업소득에는 2.2%가 적용됩니다.' },
  { q: '원천징수하면 세금 납부가 끝나나요?', a: '일반적으로 다음 해 5월 종합소득세 신고로 정산하며, 실제 기납부세액과 최종 세액에 따라 환급 또는 추가 납부가 발생할 수 있습니다.' },
  { q: '2027년에도 3.3%를 적용하는 경우가 있나요?', a: '법에서 정한 의료보건 용역, 보험모집, 방문판매·후원방문판매, 음료품 계약배달 판매 용역 등의 소득은 3.3%가 유지됩니다. 실제 소득 형태와 적용 규정을 확인해야 하며, 이 계산기는 직업명만으로 이를 판정하지 않습니다.' },
  { q: '3.3%·2.2%와 기타소득 8.8%는 어떻게 다른가요?', a: '계속적·반복적 용역은 사업소득, 일시적 용역은 기타소득에 해당할 수 있으며 세율과 필요경비 인정 기준이 다릅니다. 기타소득의 원천징수율은 유형별로 다르며 이 계산기는 사업소득 3.3%·2.2% 추정만 지원합니다.' },
  {"q":"프리랜서도 연말정산을 하나요?","a":"아니요. 연말정산은 근로소득자용이고, 프리랜서(사업소득)는 다음 해 5월 종합소득세 신고로 정산합니다. 보험모집인·방문판매원 등 일부 업종만 회사가 연말정산해 줍니다."},
  {"q":"소득이 적으면 신고 안 해도 되나요?","a":"원천징수된 세금이 있다면 신고해야 환급받습니다. 신고를 안 하면 환급도 없고, 소득이 있는데 무신고로 남으면 나중에 가산세와 건강보험료 추징 문제가 생깁니다."},
  {"q":"노란우산공제가 뭔가요?","a":"소상공인·프리랜서용 퇴직금 성격의 공제로, 납입액을 소득 구간에 따라 연 200만~600만 원까지 소득공제 받습니다. 과세표준 15% 구간이라면 500만 원 공제 시 세금이 약 80만 원 줄어듭니다. 한도는 해마다 조정되므로 가입 전 중소기업중앙회 안내를 확인하세요."},
]

export const metadata: Metadata = {
  alternates: { canonical: '/freelancer-tax' },
  title: '프리랜서 세금 계산기 (3.3%·2.2%) - ontools',
  description: '프리랜서 사업소득의 3.3%·2.2% 원천징수와 예상 지급액을 계산하세요. 2027년 지급 기준과 기존 세율을 선택할 수 있습니다.',
  keywords: ['프리랜서세금', '3.3%계산기', '2.2%계산기', '2027년 원천징수', '원천징수', '프리랜서소득세', '사업소득세'],
  openGraph: {
    title: '프리랜서 세금 계산기 (3.3%·2.2%) - ontools',
    description: '3.3%와 2027년 일반 2.2% 원천징수율을 선택해 예상 지급액을 확인하세요.',
    url: 'https://ontools.co.kr/freelancer-tax',
    siteName: 'ontools',
    type: 'website',
  },
}

export default function FreelancerTaxPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">홈</Link>{' > '}
          <span className="text-foreground">급여/세금</span>{' > '}
          <span className="text-foreground font-medium">프리랜서 세금 계산기 (3.3%·2.2%)</span>
        </div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">프리랜서 세금 계산기 (3.3%·2.2%)</h1>
          <p className="text-muted-foreground">지급일과 소득 유형에 맞는 원천징수율을 선택해 예상 지급액을 확인하세요.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <FreelancerTaxCalculator />
            <div className="mt-10 space-y-10">
              <YouTubeSection category="freelancer-tax" />
            </div>
          </div>
          <aside className="space-y-6">
            <section className="bg-[#F2EEE6] rounded-xl border border-gray-200/70 p-6">
              <h2 className="text-xl font-bold mb-4">2027년 원천징수율 변경</h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <p>일반 원천징수 대상 사업소득은 2026년까지 지급분 3.3%, 2027년 1월 1일 이후 지급분 2.2%입니다(지방소득세 포함). 일부 법정 예외는 3.3%가 유지됩니다.</p>
                <p>원천징수는 최종 세금이 아닙니다. 일반적으로 다음 해 종합소득세 신고 시 실제 기납부세액을 반영합니다.</p>
                <p>확인 기준: 2026년 12월 29일 · <a className="underline" href="https://www.law.go.kr/LSW/lsRvsDocListP.do?chrClsCd=010102&amp;lsId=001565&amp;lsRvsGubun=all" target="_blank" rel="noreferrer">소득세법 제129조·부칙 제16조</a> · <a className="underline" href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&amp;lsJoLnkSeq=1031176375" target="_blank" rel="noreferrer">지방세법 제103조의13</a></p>
              </div>
            </section>
            <section className="bg-[#F2EEE6] rounded-xl border border-gray-200/70 p-6">
              <h2 className="text-xl font-bold mb-4">종합소득세 신고</h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <p>필요경비와 각종 공제를 반영해 최종 세액을 계산합니다. 단순경비율 적용 여부는 업종, 수입금액 및 신규 사업 여부 등에 따라 달라집니다.</p>
                <p>신고 기간: 매년 5월 1일 ~ 5월 31일 (성실신고 대상자는 6월 30일까지)</p>
              </div>
            </section>
          </aside>
        </div>
        <ToolGuide sections={FREELANCER_GUIDE} />
        <FaqSection items={FREELANCER_FAQ} />
        <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
          <span className="text-sm text-gray-600">더 알아보기 — </span>
          <Link href="/guide/freelancer-tax-refund" className="text-sm font-semibold text-blue-700 hover:underline">프리랜서 3.3%·2.2%, 원천징수와 종합소득세 환급</Link>
        </div>
        <RelatedTools current="/freelancer-tax" />
      </main>
      <SiteFooter />
    </div>
  )
}
