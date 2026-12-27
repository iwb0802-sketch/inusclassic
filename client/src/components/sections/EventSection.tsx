/**
 * Design: Light section with event cards
 * Based on screenshot #15
 */
import { Gift, PenLine, Sparkles } from "lucide-react";

export default function EventSection() {
  return (
    <section id="event" className="section-light py-20 md:py-24">
      <div className="container max-w-4xl mx-auto">
        <div className="fade-in-up text-center mb-12">
          <p className="lbl lbl-mb text-[#8A6F3E] uppercase mb-3">Special Event</p>
          <h2
            className="t2 text-[#1C1B19] mb-4"
          >
            후기 참여 혜택
          </h2>
          <div className="gold-divider w-16 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Event 1 */}
          <div className="fade-in-up p-8 bg-white border border-[#DED9CE] hover:border-[#5BBCB4]/30 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#C9A96E]/5 rounded-bl-full" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-full border border-[#DED9CE] flex items-center justify-center bg-[#C9A96E]/5">
                  <Gift className="w-5 h-5 text-[#8A6F3E]" />
                </div>
                <div>
                  <p className="t8 caps text-[#8A6F3E] uppercase">Event 01</p>
                  <p className="t7 text-[#1C1B19]">
                    숨고 리뷰 이벤트
                  </p>
                </div>
              </div>
              <p className="t7 text-[#1C1B19]/70 mb-4">
                숨고 리뷰 작성 시
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="n3 inline-flex items-center gap-1 px-3 py-1.5 bg-[#C9A96E]/10 border border-[#DED9CE] text-[#8A6F3E]">
                  <Sparkles className="w-3 h-3" />
                  2만원 할인
                </span>
                <span className="t8 inline-flex items-center px-3 py-1.5 bg-[#C9A96E]/5 border border-[#DED9CE] text-[#1C1B19]/70">
                  웨딩 준비 체크리스트 제공
                </span>
              </div>
            </div>
          </div>

          {/* Event 2 */}
          <div className="fade-in-up p-8 bg-white border border-[#DED9CE] hover:border-[#5BBCB4]/30 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden" style={{ transitionDelay: "120ms" }}>
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#C9A96E]/5 rounded-bl-full" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-full border border-[#DED9CE] flex items-center justify-center bg-[#C9A96E]/5">
                  <PenLine className="w-5 h-5 text-[#8A6F3E]" />
                </div>
                <div>
                  <p className="t8 caps text-[#8A6F3E] uppercase">Event 02</p>
                  <p className="t7 text-[#1C1B19]">
                    블로그 후기 이벤트
                  </p>
                </div>
              </div>
              <p className="t7 text-[#1C1B19]/70 mb-4">
                블로그 후기 작성 시
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="t8 inline-flex items-center gap-1 px-3 py-1.5 bg-[#C9A96E]/10 border border-[#DED9CE] text-[#8A6F3E]">
                  <Sparkles className="w-3 h-3" />
                  추가 혜택 제공
                </span>
              </div>
              <a
                href="https://blog.naver.com/inusmusics/220652958346"
                target="_blank"
                rel="noopener noreferrer"
                className="tx-y b2 inline-flex items-center gap-1 mt-4 text-[#8A6F3E] hover:text-[#6F5830] transition-colors duration-300 border-b border-[#DED9CE] pb-0.5"
              >
                자세히 알아보기
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
