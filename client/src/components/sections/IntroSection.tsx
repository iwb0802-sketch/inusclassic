/**
 * Design: Dark section with asymmetric layout
 * Left: violin image, Right: text content with checkmarks
 */
import { Check } from "lucide-react";

export default function IntroSection() {
  const features = [
    "명문 음대 출신 & 현역 연주자 구성",
    "학생 연주자 없이 검증된 인원 운영",
    "예식 주간 사전 체크 + 당일 리허설 진행",
    "공간과 분위기에 맞춘 맞춤 연주 제안",
    "피아노 조율 마스터 교육과정 수료 인력 보유",
    "1부 클래식 / 2부 재즈 등 유연한 구성 가능",
  ];

  return (
    <section id="intro" className="section-dark py-20 md:py-28 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="fade-in-up relative">
            <div className="relative overflow-hidden">
              <img
                src="/images/classic-live-trio-1800.webp"
                srcSet="/images/classic-live-trio-900.webp 900w, /images/classic-live-trio-1800.webp 1800w"
                sizes="(min-width: 1024px) 560px, 100vw"
                width={1800}
                height={1168}
                alt="웨딩 현장에서 연주하는 이너스뮤직 클래식 3중주"
                className="w-full aspect-[3/2] object-cover object-center"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[rgba(240,239,233,0.10)]" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[rgba(240,239,233,0.10)]" />
          </div>

          {/* Right: Content */}
          <div className="fade-in-up" style={{ transitionDelay: "200ms" }}>
            <p className="lbl lbl-mb text-[#c9a96e] uppercase mb-4">Classical Performance</p>
            <h2
              className="t2 text-[#F0EFE9] mb-6"
            >
              공간의 분위기를 섬세하게<br />채우는 클래식 연주
            </h2>
            <p className="t6 text-[#F0EFE9]/85 mb-8">
              화촉점화의 잔잔한 소품곡부터 행진의 힘 있는 곡까지, 식순마다 어울리는 곡과 편성으로 예식의 흐름을 이어 갑니다.
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full border border-[rgba(240,239,233,0.10)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#5BBCB4]" />
                  </div>
                  <span className="t7 text-[#F0EFE9]/80">{feature}</span>
                </div>
              ))}
            </div>

            <div className="border-l-2 border-[rgba(240,239,233,0.10)] pl-4">
              <p className="t7 text-[#F0EFE9]/80 italic">
                2015년부터 4만 쌍 이상의 예식을 진행하며 쌓은 경험으로, 홀의 규모와 분위기에 맞춰 연주합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
