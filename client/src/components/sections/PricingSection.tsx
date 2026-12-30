/**
 * Design: Dark section with elegant pricing cards
 * 수정: 모바일에서 홀수(5개) 비어보이지 않게 세로 리스트로 변경
 */
import { PriceNotice, PriceDelta } from "@/components/brand/PriceUpdate";
import PianoCareTag from "@/components/brand/PianoCareTag";
import { VatNotice } from "@/components/brand/VatNotice";
import HotelPackage from "@/components/brand/HotelPackage";
import { CLASSIC_UPDATE, byKey } from "@/data/priceUpdate";
import { CLASSIC, won } from "@/data/priceTable";
import { usePhase, pick } from "@/lib/pricePhase";

const PU = { accent: "#c9a96e", text: "#F0EFE9", sub: "rgba(240,239,233,0.80)", serif: "var(--font-display-en)" };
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
  const phase = usePhase();
  const P = (k: string) => won(pick(CLASSIC[k], phase));
  const mainPrices = [
    { key: "solo", name: "Piano Solo", desc: "피아노 독주", price: P("solo"), popular: false },
    { key: "duo", name: "Duo", desc: "2중주", price: P("duo"), popular: false },
    { key: "trio", name: "Trio", desc: "3중주", price: P("trio"), popular: false },
    { key: "quartet", name: "Quartet", desc: "4중주", price: P("quartet"), popular: false },
    { key: "quintet", name: "Quintet", desc: "5중주", price: P("quintet"), popular: false },
  ];

  // 프리미엄 풀 편성 라인업 (오케스트라 에디션)
  const orchestraEdition = [
    {
      key: "sextet",
      sub: "Piano Sextet · 피아노 6중주",
      instruments: ["피아노", "바이올린", "비올라", "첼로", "플룻", "콘트라베이스"],
      price: P("sextet"),
    },
    {
      key: "septet",
      sub: "Piano Septet · 피아노 7중주",
      instruments: ["피아노", "바이올린 2대", "비올라", "첼로", "플룻", "콘트라베이스"],
      price: P("septet"),
    },
  ];

  // 오케스트라 에디션 시그니처 (최상위 편성)
  const signature = {
    key: "octet",
    sub: "Piano Octet · 피아노 8중주",
    instruments: ["피아노", "바이올린 2대", "비올라", "첼로", "플룻 2대", "콘트라베이스"],
    price: P("octet"),
  };

  return (
    <section id="pricing" className="section-dark py-20 md:py-28">
      <div className="container">
        {/* Header */}
        <div className="fade-in-up text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-px bg-[rgba(240,239,233,0.10)]" />
            <span className="text-[#c9a96e] text-[13px] tracking-[0.28em] uppercase" style={{ fontFamily: "var(--font-display-en)" }}>
              INUS MUSIC
            </span>
            <div className="w-8 h-px bg-[rgba(240,239,233,0.10)]" />
          </div>
          <h2
            className="t2 en text-[#F0EFE9] mb-2"
          >
            Classic Ensemble
          </h2>
          <p
            className="t3 en text-[#c9a96e]"
            style={{ fontStyle: "italic" }}
          >
            Price Guide
          </p>
          <div className="gold-divider w-16 mx-auto mt-6" />
        </div>

        {/* 2027 가격 조정 사전 안내 */}
        <div className="fade-in-up mb-16 -mt-4">
          <PriceNotice {...PU} />
        </div>

        {/* 기본 구성 안내 - 기존 독립 섹션(483px)에서 흡수 */}
        <div className="fade-in-up max-w-3xl mx-auto mb-14">
          <p className="t8 caps text-center text-[#F0EFE9]/80 uppercase mb-4">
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
                className="px-4 py-3 text-center border border-[rgba(240,239,233,0.10)] hover:border-[#5BBCB4]/40 transition-colors duration-300"
              >
                <p
                  className="t8 text-[#c9a96e] mb-1"
                >
                  {comp.name}
                </p>
                <p className="t7 text-[#F0EFE9]/80 break-keep"><Instruments items={comp.instruments} /></p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Pricing - 본식 연주 */}
        <div className="fade-in-up max-w-4xl mx-auto mb-20">
          <h3 className="t4 text-center text-[#F0EFE9] uppercase mb-10">본식 연주</h3>

          {/* Desktop: 5-column grid */}
          <div className="hidden md:flex md:flex-wrap md:justify-center gap-4">
            {mainPrices.map((item, i) => (
              <div
                key={i}
                className={`relative w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] px-3 py-6 text-center border transition-all duration-300 hover:border-[#5BBCB4]/60 hover:-translate-y-1 ${
                  item.popular
                    ? "border-[rgba(240,239,233,0.10)] bg-[#c9a96e]/5"
                    : "border-[rgba(240,239,233,0.10)] bg-transparent"
                }`}
              >
                {item.popular && (
                  <div className="t8 caps absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#c9a96e] text-[#0D0E12] uppercase">
                    인기
                  </div>
                )}
                <p
                  className="t7 text-[#F0EFE9] mb-1"
                >
                  {item.name}
                </p>
                <p className="t7 text-[#F0EFE9]/80 mb-4">{item.desc}</p>
                <p className="n2 !whitespace-nowrap text-[#c9a96e]">
                  {item.price}
                <span className="text-[#F0EFE9]/80"><span className="won">원</span></span></p>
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
                } border-[rgba(240,239,233,0.10)]`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="t7 text-[#c9a96e]/85 w-5"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="t7 text-[#F0EFE9]">
                      {item.name}
                    </p>
                    <p className="t7 text-[#F0EFE9]/80">{item.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="n3 text-[#c9a96e]">
                    {item.price}
                  <span className="text-[#F0EFE9]/80">원</span></p>
                  <PriceDelta {...PU} variant="right" className="mt-2" now={nextOf(item.key).now} next={nextOf(item.key).next} />
                </div>
              </div>
            ))}
          </div>
          <VatNotice color="rgba(240,239,233,0.80)" className="mt-8" />
        </div>

        {/* Orchestra Edition - 프리미엄 풀 편성 라인업 */}
        <div className="fade-in-up max-w-4xl mx-auto mb-20" style={{ transitionDelay: "150ms" }}>
          <div className="relative border border-[rgba(240,239,233,0.10)]    p-6 md:p-10">
            <div className="t8 caps absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#c9a96e] text-[#0D0E12] uppercase whitespace-nowrap">
              Premium
            </div>

            <div className="text-center mb-10 pt-3">
              <p
                className="lbl lbl-mb text-[#c9a96e] uppercase mb-2"
              >
                Premium Ensemble
              </p>
              <h3
                className="t3 en text-[#F0EFE9] mb-3"
              >
                Orchestra Edition
              </h3>
              <p
                className="t7 text-[#F0EFE9]/80 break-keep"
                style={{ wordBreak: "keep-all" }}
              >
                풍성한 선율을 완성하는<br className="sm:hidden" /> 이너스뮤직의 프리미엄 풀 편성
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {orchestraEdition.map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col border border-[rgba(240,239,233,0.10)] bg-[#0D0E12]/40 p-6 md:p-7 text-center hover:border-[#5BBCB4]/60 transition-all duration-300"
                >
                  <p
                    className="lbl text-[#c9a96e] uppercase mb-1"
                  >
                    {item.sub}
                  </p>
                  <p
                    className="t7 text-[#F0EFE9] mb-4"
                  >
                    Orchestra Edition
                  </p>
                  <p className="t7 text-[#F0EFE9]/80 mb-5 break-keep" style={{ wordBreak: "keep-all" }}>
                    <Instruments items={item.instruments} />
                  </p>
                  <p className="n2 text-[#c9a96e]">
                    {item.price}
                  <span className="text-[#F0EFE9]/80"><span className="won">원</span></span></p>
                  <PriceDelta {...PU} now={nextOf(item.key).now} next={nextOf(item.key).next} className="mx-auto max-w-[220px]" />
                  <PianoCareTag accent="#c9a96e" className="mt-6" />
                </div>
              ))}

              {/* SIGNATURE — 피아노 8중주 */}
              <div
                className="relative md:col-span-2 flex flex-col border border-[rgba(201,169,110,0.40)] px-6 pt-12 pb-8 md:px-12 md:pt-14 md:pb-10 text-center"
                style={{
                  background:
                    "#16171C",
                  boxShadow: "none",
                }}
              >
                <span aria-hidden className="pointer-events-none absolute inset-[5px] border border-[rgba(240,239,233,0.10)]" />
                <span
                  aria-hidden
                  className="absolute left-0 right-0 top-0 h-px"
                  style={{ background: "rgba(240,239,233,0.10)" }}
                />
                <div className="t8 caps absolute -top-3 left-1/2 -translate-x-1/2 px-5 py-1 bg-[#0D0E12] border border-[rgba(240,239,233,0.10)] text-[#c9a96e] uppercase whitespace-nowrap">
                  Signature
                </div>
                <p
                  className="lbl relative text-[#c9a96e] uppercase mb-2"
                >
                  {signature.sub}
                </p>
                <p
                  className="t3 en relative text-[#F0EFE9] mb-2"
                >
                  Orchestra Edition
                </p>
                <p className="t7 relative text-[#c9a96e]/80 mb-5 break-keep" style={{ wordBreak: "keep-all" }}>
                  오케스트라 에디션을 대표하는<br className="sm:hidden" /> 최상위 시그니처 편성
                </p>
                <div className="relative mx-auto mb-5 h-px w-12 bg-[rgba(240,239,233,0.10)]" />
                <p className="t7 relative text-[#F0EFE9]/80 mb-6 break-keep max-w-md mx-auto" style={{ wordBreak: "keep-all" }}>
                  <Instruments items={signature.instruments} />
                </p>
                <p className="n1 relative text-[#c9a96e]">
                  {signature.price}
                <span className="text-[#F0EFE9]/80"><span className="won">원</span></span></p>
                <PriceDelta {...PU} now={nextOf(signature.key).now} next={nextOf(signature.key).next} className="mx-auto max-w-[220px]" />
                <PianoCareTag accent="#c9a96e" className="relative mt-7" />
              </div>
            </div>
          </div>
        </div>

        {/* Reception Pricing - 피로연 연주 */}
        <div className="fade-in-up max-w-3xl mx-auto mb-20" style={{ transitionDelay: "200ms" }}>
          <h3 className="t4 text-center text-[#F0EFE9] uppercase mb-10">피로연 연주 금액안내</h3>
          <div className="border border-[rgba(240,239,233,0.10)] p-6 md:p-10">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[rgba(240,239,233,0.10)] pb-5 gap-2">
                <span className="t7 text-[#F0EFE9]/80 break-keep">
                  사진 촬영 종료 후부터<br className="sm:hidden" /> 내빈 인사 전까지 연주<br />
                  본식 편성 연주자 기준 금액입니다.
                </span>
                <span className="n3 text-[#c9a96e] flex-shrink-0">1인당 <span className="t7">50,000</span>원 추가</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <span className="t7 text-[#F0EFE9]/80 break-keep">
                  내빈 인사까지 연장 시
                </span>
                <span className="n3 text-[#c9a96e] flex-shrink-0">1인당 <span className="t7">30,000</span>원 추가</span>
              </div>
            </div>
            <p className="n3 text-[#F0EFE9]/80 mt-6 text-center">
              * 연장 진행 시 인당 총 80,000원
            </p>
          </div>
        </div>

        {/* Hotel Wedding Collection - 클래식 본식 + 재즈 피로연 */}
        <div className="mb-24 md:mb-28">
          <HotelPackage accent="#c9a96e" revealClass="fade-in-up" />
        </div>

        {/* 악기 구성 커스텀 + 특수 악기 추가 옵션 */}
        <div className="fade-in-up max-w-4xl mx-auto" style={{ transitionDelay: "150ms" }}>
          <h3 className="t4 text-center text-[#F0EFE9] uppercase mb-10">악기 구성 커스텀</h3>
          <div className="border border-[rgba(240,239,233,0.10)] p-6 md:p-10">
            <div className="text-center">
              <p
                className="lbl text-[#c9a96e] uppercase mb-3"
              >
                Custom Ensemble
              </p>
              <p className="t6 text-[#F0EFE9]/85 break-keep max-w-xl mx-auto" style={{ wordBreak: "keep-all" }}>
                두 분의 취향과 예식 분위기에 맞춰<br className="sm:hidden" /> 악기 구성을 자유롭게 조율할 수 있으며,<br />
                최적의 앙상블 구성은<br className="sm:hidden" /> 상담을 통해 안내해 드립니다.
              </p>
            </div>

            <div className="gold-divider w-12 mx-auto my-8 md:my-10" />

            <div className="text-center mb-7">
              <p
                className="lbl text-[#c9a96e] uppercase mb-2"
              >
                Special Instrument
              </p>
              <p className="t3 text-[#F0EFE9] mb-3">
                특수 악기 추가
              </p>
              <p className="t7 text-[#F0EFE9]/80 break-keep max-w-md mx-auto" style={{ wordBreak: "keep-all" }}>
                예식의 중요한 순간에<br className="sm:hidden" /> 어울리는 악기를 더할 수 있습니다.<br />
                기존 클래식 편성에<br className="sm:hidden" /> 연주자 1인이 추가되는 구성입니다.
              </p>
            </div>

            <div className="max-w-xl mx-auto">
              <div className="t7 grid grid-cols-[1.25fr_1fr_1fr] gap-x-3 pb-3 border-b border-[rgba(240,239,233,0.10)] text-[#5BBCB4]">
                <span>추가 악기</span>
                <span className="text-right">본식 추가 금액</span>
                <span className="text-right">2부 추가 시</span>
              </div>
              {[
                { name: "트럼펫 연주자 1인", desc: ["신랑 입장과 행진에", "밝고 힘 있는 음색을 더합니다."], main: "+300,000", second: "+100,000" },
                { name: "하프 연주자 1인", desc: ["식전 로비 연주와 본식 앙상블에", "맑고 우아한 울림을 더합니다."], main: `+${P("harp")}`, second: `+${P("harpPart2")}` },
                { name: "튜블러벨 연주자 1인", desc: ["본식 앙상블에", "종소리의 웅장한 울림을 더합니다."], main: `+${P("tubularBell")}`, second: `+${P("tubularBellPart2")}` },
              ].map((r) => (
                <div key={r.name} className="py-4 border-b border-[rgba(240,239,233,0.10)]">
                  <div className="grid grid-cols-[1.25fr_1fr_1fr] gap-x-3 items-center">
                    <span className="t7 text-[#F0EFE9]/80 break-keep">{r.name}</span>
                    <span className="n3 text-right text-[#F0EFE9] whitespace-nowrap">
                      {r.main}<span className="text-[#F0EFE9]/80">원</span>
                    </span>
                    <span className="n3 text-right text-[#c9a96e] whitespace-nowrap">
                      {r.second}<span className="text-[#F0EFE9]/80">원</span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[#F0EFE9]/80 break-keep" style={{ wordBreak: "keep-all" }}>
                    {r.desc[0]}<br className="sm:hidden" /> {r.desc[1]}
                  </p>
                </div>
              ))}
              <div className="t7 pt-4 text-[#F0EFE9]/80 text-center break-keep space-y-1.5" style={{ wordBreak: "keep-all" }}>
                <p>
                  ※ 기존 클래식 상품 구성에<br className="sm:hidden" /> 연주자를 추가할 경우의 금액입니다.
                </p>
                <p>
                  ※ 하프와 튜블러벨은<br className="sm:hidden" /> 연주자 일정을 확인한 뒤 예약이 확정됩니다.
                </p>
                <p>
                  ※ 하프와 튜블러벨은 악기 크기가 커서,<br className="sm:hidden" /> 예식장 반입과 설치 가능 여부를<br className="sm:hidden" /> 상담 시 함께 확인합니다.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
