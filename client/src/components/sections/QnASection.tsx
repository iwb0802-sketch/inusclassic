/**
 * Design: Dark section with accordion-style Q&A
 * Based on screenshots #16, #17
 */
import { useState } from "react";
import { ChevronDown, Shield, GraduationCap } from "lucide-react";

export default function QnASection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const questions = [
    {
      icon: Shield,
      q: "예식 당일 펑크가 걱정돼요.",
      a: [
        "예식 당일까지 세 단계로 확인합니다.",
        "",
        "• 예식 당일 2시간 전, 연주자 준비 상태 1차 체크",
        "• 예식 1시간 전, 현장 도착 여부 2차 확인",
        "• 만일의 상황 대비, 예비 연주자 대기",
        "• 업체와 전속 계약 체결 후 진행",
        "• 사전 관리 시스템을 통해 철저히 관리",
      ],
      highlight: "NO-SHOW 0%",
      highlightDesc: "지금까지 펑크율 0%를 유지하고 있습니다.",
    },
    {
      icon: GraduationCap,
      q: "연주자들은 학생인가요?",
      a: [
        "아닙니다.",
        "",
        "• 명문 음대 출신 연주자들로 구성",
        "• 현역 연주자 및 단원으로 활동 중인 검증된 인원만 선별",
        "• 학생 연주자는 배정하지 않음",
        "• 오디션 및 내부 기준을 통해 엄격하게 선별",
        "• 100명 이상의 연주자\u00A0풀을 보유, 예식 일정에 맞춰 안정적으로 배정",
        "• 요청하시면 실제 배정된 연주자의 프로필(학력 및 주요 경력)을 확인하실 수 있습니다.",
        "• 연주자 배정은 늦어도 예식 주 화요일까지 완료되며, 요청하신 프로필은 예식 주 화요일부터 목요일 사이에 전달해 드립니다.",
      ],
      highlight: "100+ 연주자\u00A0풀",
      highlightDesc: "예식 규모와 편성에 맞는 연주자를 배정합니다.",
    },
  ];

  return (
    <section id="qna" className="section-dark py-20 md:py-28">
      <div className="container max-w-3xl mx-auto">
        <div className="fade-in-up text-center mb-16">
          <p className="lbl lbl-mb text-[#c9a96e] uppercase mb-3">FAQ</p>
          <h2
            className="t2 text-[#F0EFE9] mb-4"
          >
            자주 묻는 질문
          </h2>
          <div className="gold-divider w-16 mx-auto" />
        </div>

        <div className="space-y-4">
          {questions.map((item, i) => (
            <div
              key={i}
              className="fade-in-up border border-[rgba(240,239,233,0.10)] overflow-hidden"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[#5BBCB4]/10 transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full border border-[rgba(240,239,233,0.10)] flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-[#5BBCB4]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="t7 text-[#5BBCB4] mr-2">Q.</span>
                    <span className="t6 text-[#F0EFE9]">{item.q}</span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#5BBCB4] transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-out ${
                  openIndex === i ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 pl-[4.5rem]">
                  <div className="border-l-2 border-[rgba(240,239,233,0.10)] pl-4">
                    {item.a.map((line, j) => (
                      <p key={j} className={`t7 text-[#F0EFE9]/80 ${line === "" ? "h-3" : ""}`}>
                        {line.split(/(\S*\([^)]*\)\S*)/).map((part, k) =>
                          k % 2 === 1 ? (
                            <span key={k} className="inline-block whitespace-nowrap">{part}</span>
                          ) : (
                            part
                          )
                        )}
                      </p>
                    ))}
                    {item.highlight && (
                      <div className="mt-5 p-4 bg-[#c9a96e]/5 border border-[rgba(240,239,233,0.10)]">
                        <p className="t7 text-[#c9a96e] mb-1">
                          {item.highlight}
                        </p>
                        <p className="t7 text-[#F0EFE9]/80">{item.highlightDesc}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
