/**
 * Design: Dark section with gold accent numbers
 * Trust indicators: Since 2015, 1000+ reviews, 40000+ weddings
 */
/* 실적 숫자: 숫자 / 한글 단위 / 기호(+, %) 분리 표기 */
function StatText({ value }: { value: string }) {
  const m = value.match(/^([\d.,]+)([가-힣]*)([+%]*)$/);
  if (!m) return <>{value}</>;
  return (
    <>
      {m[1]}
      {m[2] && <span className="stat-unit">{m[2]}</span>}
      {m[3] && <span className="stat-sym">{m[3]}</span>}
    </>
  );
}

export default function TrustSection() {
  const stats = [
    { number: "SINCE 2015", label: "10년 이상 축적된", sublabel: "웨딩 진행 경험" },
    { number: "5,000+", label: "누적 후기", sublabel: "실제 고객이 남긴 신뢰의 기록" },
    { number: "40,000+", label: "쌍 이상 진행", sublabel: "오랜 시간 축적된 운영 노하우", basis: "2015년부터 이너스뮤직이 진행한 예식 기준" },
  ];

  return (
    <section id="trust" className="section-dark py-16 md:py-20">
      <div className="container max-w-4xl mx-auto">
        <div className="fade-in-up text-center mb-12">
          <p className="lbl lbl-mb text-[#c9a96e] uppercase mb-3">Trust & Experience</p>
          <h2
            className="t3 text-[#F0EFE9] mb-4"
          >
            신뢰할 수 있는 이유
          </h2>
          <div className="gold-divider w-16 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="fade-in-up text-center relative"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Vertical divider between items */}
              {i < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-[rgba(240,239,233,0.10)]" />
              )}
              <p
                className="stat stat--jz text-[#c9a96e] mb-3"
              >
                <StatText value={stat.number} />
              </p>
              <p className="stat-lbl text-[#F0EFE9]/80 mb-1">{stat.label}</p>
              <p className="stat-lbl text-[#F0EFE9]/80">{stat.sublabel}</p>
              {"basis" in stat && stat.basis && <p className="stat-basis mt-2">{stat.basis}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
