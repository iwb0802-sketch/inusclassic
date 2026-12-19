/**
 * Design: Light section - 완성형 웨딩 패키지만 표시
 * 기본 구성 안내는 PricingSection으로 통합됨 (다이어트)
 */
export default function CompositionSection() {
  return (
    <section className="section-light py-20 md:py-28">
      <div className="container">
        <div className="fade-in-up max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="lbl lbl-mb text-[#8A6F3E] uppercase mb-3">Complete Package</p>
            <h2
              className="t2 text-[#1C1B19] mb-4"
            >
              완성형 웨딩 패키지
            </h2>
            <div className="gold-divider w-16 mx-auto" />
          </div>
          <div className="p-8 md:p-10 border border-[#DED9CE] bg-white text-center">
            <p className="t7 text-[#1C1B19]/70 mb-4">
              사회 · 축가 · 연주 · 뮤지컬웨딩을<br />
              한 팀이 함께 준비합니다.
            </p>
            <p
              className="t6 text-[#1C1B19] mb-4"
            >
              각 식순이 자연스럽게 이어지도록<br />
              예식 전체의 흐름을 세심하게 설계합니다.
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-8 h-px bg-[rgba(240,239,233,0.10)]" />
              <div className="w-2 h-2 rotate-45 border border-[#DED9CE]" />
              <div className="w-8 h-px bg-[rgba(240,239,233,0.10)]" />
            </div>
            <a
              href="https://www.inusmusic.com/package"
              target="_blank"
              rel="noopener noreferrer"
              className="b1 inline-flex items-center gap-2 mt-6 px-6 py-3 border border-[#DED9CE] text-[#8A6F3E] hover:bg-[#C9A96E] hover:text-[#0D0E12] transition-all duration-500"
            >
              완성형 패키지 자세히 보기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
