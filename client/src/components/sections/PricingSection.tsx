/**
 * Design: Dark section with elegant pricing cards
 * 수정: 모바일에서 홀수(5개) 비어보이지 않게 세로 리스트로 변경
 */
import { PriceNotice, PriceDelta } from "@/components/brand/PriceUpdate";
import { CLASSIC_UPDATE, byKey } from "@/data/priceUpdate";

const PU = { accent: "#c9a96e", text: "#f8f4ef", sub: "rgba(248,244,239,0.5)", serif: "'Playfair Display', 'Noto Serif KR', serif" };
const nextOf = (key: string) => byKey(CLASSIC_UPDATE, key)!;

/** 악기 편성 — 항목 단위로만 줄바꿈 */
function Instruments({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t, i) => (
        <span key={t}>
          <span className="inline-block whitespace-nowrap">
            {t}
            {i < items.length - 1 ? " +" : ""}
          </span>
          {i < items.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

export default function PricingSection() {
  const mainPrices = [
    { key: "solo", name: "Piano Solo", desc: "피아노 독주", price: "100,000", popular: false },
    { key: "duo", name: "Duo", desc: "2중주", price: "180,000", popular: false },
    { key: "trio", name: "Trio", desc: "3중주", price: "230,000", popular: false },
    { key: "quartet", name: "Quartet", desc: "4중주", price: "300,000", popular: false },
    { key: "quintet", name: "Quintet", desc: "5중주", price: "370,000", popular: false },
  ];

  // 프리미엄 풀 편성 라인업 (오케스트라 에디션)
  const orchestraEdition = [
    {
      key: "sextet",
      sub: "Piano Sextet · 피아노 6중주",
      instruments: ["피아노", "바이올린", "비올라", "첼로", "플룻", "콘트라베이스"],
      price: "450,000",
    },
    {
      key: "septet",
      sub: "Piano Septet · 피아노 7중주",
      instruments: ["피아노", "바이올린 2대", "비올라", "첼로", "플룻", "콘트라베이스"],
      price: "520,000",
    },
  ];

  // 오케스트라 에디션 시그니처 (최상위 편성)
  const signature = {
    key: "octet",
    sub: "Piano Octet · 피아노 8중주",
    instruments: ["피아노", "바이올린 2대", "비올라", "첼로", "플룻 2대", "콘트라베이스"],
    price: "600,000",
  };

  return (
    <section id="pricing" className="section-dark py-20 md:py-28">
      <div className="container">
        {/* Header */}
        <div className="fade-in-up text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-px bg-[#c9a96e]/40" />
            <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
              INUSMUSIC
            </span>
            <div className="w-8 h-px bg-[#c9a96e]/40" />
          </div>
          <h2
            className="text-2xl md:text-4xl text-[#f8f4ef] mb-2"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
          >
            Classic Ensemble
          </h2>
          <p
            className="text-[#c9a96e] text-lg md:text-xl"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
          >
            Special Price
          </p>
          <div className="gold-divider w-16 mx-auto mt-6" />
        </div>

        {/* 2027 가격 조정 사전 안내 */}
        <div className="fade-in-up mb-16 -mt-4">
          <PriceNotice {...PU} />
        </div>

        {/* 기본 구성 안내 - 기존 독립 섹션(483px)에서 흡수 */}
        <div className="fade-in-up max-w-3xl mx-auto mb-14">
          <p className="text-center text-[#f8f4ef]/40 text-xs tracking-wider uppercase mb-4">
            Ensemble · 기본 구성 안내
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { name: "Trio (3중주)", instruments: ["피아노", "바이올린", "첼로"] },
              { name: "Quartet (4중주)", instruments: ["피아노", "바이올린", "첼로", "비올라"] },
              { name: "Quintet (5중주)", instruments: ["피아노", "바이올린", "첼로", "비올라", "콘트라베이스"] },
            ].map((comp, i) => (
              <div
                key={i}
                className="px-4 py-3 text-center border border-[#c9a96e]/15 hover:border-[#c9a96e]/40 transition-colors duration-300"
              >
                <p
                  className="text-[#c9a96e] text-xs font-medium mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {comp.name}
                </p>
                <p className="text-[#f8f4ef]/50 text-[11px] leading-snug break-keep"><Instruments items={comp.instruments} /></p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Pricing - 본식 연주 */}
        <div className="fade-in-up max-w-4xl mx-auto mb-20">
          <h3 className="text-center text-[#c9a96e] text-sm tracking-wider uppercase mb-10">본식 연주</h3>

          {/* Desktop: 5-column grid */}
          <div className="hidden md:grid grid-cols-5 gap-4">
            {mainPrices.map((item, i) => (
              <div
                key={i}
                className={`relative p-6 text-center border transition-all duration-300 hover:border-[#c9a96e]/60 hover:-translate-y-1 ${
                  item.popular
                    ? "border-[#c9a96e]/60 bg-[#c9a96e]/5"
                    : "border-[#c9a96e]/15 bg-transparent"
                }`}
              >
                {item.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#c9a96e] text-[#0f1419] text-[10px] tracking-wider uppercase font-medium">
                    인기
                  </div>
                )}
                <p
                  className="text-[#f8f4ef] text-sm mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.name}
                </p>
                <p className="text-[#f8f4ef]/50 text-xs mb-4">{item.desc}</p>
                <p className="text-[#c9a96e] text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.price}
                </p>
                <p className="text-[#f8f4ef]/40 text-[10px] mt-1">원</p>
                <PriceDelta {...PU} compact now={nextOf(item.key).now} next={nextOf(item.key).next} />
              </div>
            ))}
          </div>

          {/* Mobile: Vertical list (깔끔한 세로 리스트) */}
          <div className="md:hidden space-y-0">
            {mainPrices.map((item, i) => (
              <div
                key={i}
                className={`flex items-center justify-between py-4 border-b transition-all duration-300 ${
                  i === 0 ? "border-t" : ""
                } border-[#c9a96e]/15`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="text-[#c9a96e]/40 text-[10px] w-5"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[#f8f4ef] text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {item.name}
                    </p>
                    <p className="text-[#f8f4ef]/40 text-xs">{item.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[#c9a96e] text-lg font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {item.price}
                  </p>
                  <p className="text-[#f8f4ef]/40 text-[10px]">원</p>
                  <PriceDelta {...PU} variant="right" className="mt-2" now={nextOf(item.key).now} next={nextOf(item.key).next} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Orchestra Edition - 프리미엄 풀 편성 라인업 */}
        <div className="fade-in-up max-w-4xl mx-auto mb-20" style={{ transitionDelay: "150ms" }}>
          <div className="relative border border-[#c9a96e]/40 bg-gradient-to-b from-[#c9a96e]/[0.08] to-transparent p-6 md:p-10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#c9a96e] text-[#0f1419] text-[10px] tracking-[0.2em] uppercase font-semibold whitespace-nowrap">
              Premium
            </div>

            <div className="text-center mb-10 pt-3">
              <p
                className="text-[#c9a96e] text-xs tracking-[0.25em] uppercase mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Premium Ensemble
              </p>
              <h3
                className="text-[#f8f4ef] text-2xl md:text-3xl mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
              >
                Orchestra Edition
              </h3>
              <p
                className="text-[#f8f4ef]/50 text-xs md:text-sm break-keep"
                style={{ wordBreak: "keep-all" }}
              >
                풍성한 선율을 완성하는<br className="sm:hidden" /> 이너스뮤직의 프리미엄 풀 편성
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {orchestraEdition.map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col border border-[#c9a96e]/25 bg-[#0f1419]/40 p-6 md:p-7 text-center hover:border-[#c9a96e]/60 transition-all duration-300"
                >
                  <p
                    className="text-[#c9a96e] text-[11px] tracking-[0.2em] uppercase mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.sub}
                  </p>
                  <p
                    className="text-[#f8f4ef] text-sm mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Orchestra Edition
                  </p>
                  <p className="text-[#f8f4ef]/60 text-xs mb-5 break-keep leading-relaxed" style={{ wordBreak: "keep-all" }}>
                    <Instruments items={item.instruments} />
                  </p>
                  <p className="text-[#c9a96e] text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {item.price}
                  </p>
                  <p className="text-[#f8f4ef]/40 text-[10px] mt-1">원</p>
                  <PriceDelta {...PU} now={nextOf(item.key).now} next={nextOf(item.key).next} className="mx-auto max-w-[220px]" />
                </div>
              ))}

              {/* SIGNATURE — 피아노 8중주 */}
              <div
                className="relative md:col-span-2 flex flex-col border border-[#c9a96e]/70 px-6 pt-12 pb-8 md:px-12 md:pt-14 md:pb-10 text-center"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(201,169,110,0.16) 0%, rgba(201,169,110,0.05) 55%, rgba(15,20,25,0.5) 100%)",
                  boxShadow: "0 0 40px -12px rgba(201,169,110,0.35)",
                }}
              >
                <span aria-hidden className="pointer-events-none absolute inset-[5px] border border-[#c9a96e]/20" />
                <span
                  aria-hidden
                  className="absolute left-0 right-0 top-0 h-px"
                  style={{ background: "linear-gradient(90deg, transparent, #c9a96e, transparent)" }}
                />
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-5 py-1 bg-[#0f1419] border border-[#c9a96e] text-[#c9a96e] text-[10px] tracking-[0.35em] uppercase font-semibold whitespace-nowrap">
                  Signature
                </div>
                <p
                  className="relative text-[#c9a96e] text-[11px] tracking-[0.2em] uppercase mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {signature.sub}
                </p>
                <p
                  className="relative text-[#f8f4ef] text-xl md:text-2xl mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                >
                  Orchestra Edition
                </p>
                <p className="relative text-[#c9a96e]/80 text-xs mb-5 break-keep" style={{ wordBreak: "keep-all" }}>
                  오케스트라 에디션을 대표하는<br className="sm:hidden" /> 최상위 시그니처 편성
                </p>
                <div className="relative mx-auto mb-5 h-px w-12 bg-[#c9a96e]/50" />
                <p className="relative text-[#f8f4ef]/75 text-xs md:text-sm mb-6 break-keep leading-relaxed max-w-md mx-auto" style={{ wordBreak: "keep-all" }}>
                  <Instruments items={signature.instruments} />
                </p>
                <p className="relative text-[#c9a96e] text-3xl md:text-4xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {signature.price}
                </p>
                <p className="relative text-[#f8f4ef]/40 text-[10px] mt-1">원</p>
                <PriceDelta {...PU} now={nextOf(signature.key).now} next={nextOf(signature.key).next} className="mx-auto max-w-[220px]" />
              </div>
            </div>
          </div>
        </div>

        {/* 악기 구성 커스텀 + 트럼펫 추가 옵션 */}
        <div className="fade-in-up max-w-4xl mx-auto mb-20" style={{ transitionDelay: "150ms" }}>
          <h3 className="text-center text-[#c9a96e] text-sm tracking-wider uppercase mb-10">악기 구성 커스텀</h3>
          <div className="border border-[#c9a96e]/20 p-6 md:p-10">
            <div className="text-center">
              <p
                className="text-[#c9a96e] text-xs tracking-[0.25em] uppercase mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Custom Ensemble
              </p>
              <p className="text-[#f8f4ef]/70 text-sm md:text-base leading-relaxed break-keep max-w-xl mx-auto" style={{ wordBreak: "keep-all" }}>
                두 분의 취향과 예식 분위기에 맞춰<br className="sm:hidden" /> 악기 구성을 자유롭게 조율할 수 있으며,<br />
                최적의 앙상블 구성은<br className="sm:hidden" /> 상담을 통해 안내해 드립니다.
              </p>
            </div>

            <div className="gold-divider w-12 mx-auto my-8 md:my-10" />

            <div className="text-center mb-7">
              <p
                className="text-[#c9a96e] text-xs tracking-[0.25em] uppercase mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Trumpet Option
              </p>
              <p className="text-[#f8f4ef] text-lg mb-3" style={{ fontFamily: "'Playfair Display', 'Noto Serif KR', serif" }}>
                트럼펫 연주자 추가
              </p>
              <p className="text-[#f8f4ef]/55 text-xs md:text-sm leading-relaxed break-keep max-w-md mx-auto" style={{ wordBreak: "keep-all" }}>
                트럼펫 특유의 웅장하고 화려한 음색으로<br className="sm:hidden" /> 더욱 품격 있고 특별한 웨딩 연출이 가능합니다.
              </p>
            </div>

            <div className="max-w-xl mx-auto">
              <div className="grid grid-cols-[1.25fr_1fr_1fr] gap-x-3 pb-3 border-b border-[#c9a96e]/30 text-[11px] md:text-xs text-[#c9a96e] tracking-wide">
                <span>추가 악기</span>
                <span className="text-right">본식 추가 금액</span>
                <span className="text-right">2부 추가 진행 시</span>
              </div>
              <div className="grid grid-cols-[1.25fr_1fr_1fr] gap-x-3 items-center py-4">
                <span className="text-[13px] md:text-sm text-[#f8f4ef]/80 break-keep">트럼펫 연주자 1인</span>
                <span className="text-right text-sm md:text-lg font-semibold text-[#f8f4ef] whitespace-nowrap" style={{ fontFamily: "'Playfair Display', serif" }}>
                  +300,000<span className="text-[10px] md:text-xs font-normal text-[#f8f4ef]/50">원</span>
                </span>
                <span className="text-right text-sm md:text-lg font-semibold text-[#c9a96e] whitespace-nowrap" style={{ fontFamily: "'Playfair Display', serif" }}>
                  +100,000<span className="text-[10px] md:text-xs font-normal text-[#f8f4ef]/50">원</span>
                </span>
              </div>
              <p className="text-[#f8f4ef]/40 text-xs pt-4 border-t border-[#c9a96e]/15 text-center break-keep leading-relaxed" style={{ wordBreak: "keep-all" }}>
                * 기존 클래식 상품 구성에<br className="sm:hidden" /> 연주자를 추가할 경우의 금액입니다.
              </p>
            </div>
          </div>
        </div>

        {/* Reception Pricing - 피로연 연주 */}
        <div className="fade-in-up max-w-3xl mx-auto" style={{ transitionDelay: "200ms" }}>
          <h3 className="text-center text-[#c9a96e] text-sm tracking-wider uppercase mb-10">피로연 연주 금액안내</h3>
          <div className="border border-[#c9a96e]/20 p-6 md:p-10">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#c9a96e]/10 pb-5 gap-2">
                <div>
                  <span className="text-[#f8f4ef]/80 text-sm">2부 피로연 연주 요청 시</span>
                </div>
                <span className="text-[#c9a96e] font-semibold text-base">1인당 <span className="text-lg">50,000</span>원 추가</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#c9a96e]/10 pb-5 gap-2">
                <div>
                  <span className="text-[#f8f4ef]/80 text-sm">기본 연주 범위</span>
                  <p className="text-[#f8f4ef]/40 text-xs mt-1">피로연 연주는 사진 촬영 종료 후부터 내빈 인사 전까지 진행됩니다.</p>
                </div>
                <span className="text-[#f8f4ef]/60 text-sm flex-shrink-0">촬영 종료 ~ 내빈 인사 전</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <div>
                  <span className="text-[#f8f4ef]/80 text-sm">연장 진행 안내</span>
                  <p className="text-[#f8f4ef]/40 text-xs mt-1">내빈 인사 시점까지 연주를 원하실 경우 진행 시간이 연장됩니다.</p>
                </div>
                <span className="text-[#c9a96e] font-semibold text-base flex-shrink-0">1인당 <span className="text-lg">30,000</span>원 추가</span>
              </div>
            </div>
            <p className="text-[#f8f4ef]/40 text-xs mt-6 text-center">
              * 연장 진행 시 인당 총 80,000원
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
