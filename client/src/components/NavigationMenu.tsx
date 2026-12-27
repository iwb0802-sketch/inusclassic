/**
 * 오른쪽 상단 햄버거 메뉴
 * 클릭시 풀스크린 오버레이로 메뉴 표시
 * 메뉴 항목: 메인, 소개, 영상, 서비스(드롭다운), 후기, 견적
 * 서비스 드롭다운: 결혼식사회, 재즈연주, 축가, 뮤지컬웨딩, 모바일청첩장, 완성패키지
 */
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { MyWeddingButton, MyWeddingCard } from "@/components/brand/MyWeddingNav";

const serviceDropdownItems = [
  { label: "메인홈페이지", href: "https://www.inusmusic.com/" },
  { label: "결혼식사회", href: "https://www.inusmc.co.kr/" },
  { label: "재즈연주", href: "https://inusjazz.kr/" },
  { label: "축가", href: "https://inusmusic.kr/" },
  { label: "뮤지컬웨딩", href: "https://inusmw.kr/" },
  { label: "모바일청첩장", href: "https://inuscard.com" },
  { label: "음원편집", href: "https://www.inusmusic.com/audio", isNew: true },
  { label: "식전영상제작", href: "https://www.inusmusic.com/prewedding-video", isNew: true },
  { label: "완성패키지", href: "https://www.inusmusic.com/package" },
];

const menuItems = [
  { label: "메인", target: "top" },
  { label: "소개", target: "intro" },
  { label: "영상", target: "videos" },
  { label: "서비스", target: "more-services", hasDropdown: true },
  { label: "후기", target: "reviews" },
  { label: "견적", target: "pricing" },
];

export default function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showGlow, setShowGlow] = useState(true);
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 초기 glow 펄스 - 3번 반짝인 후 멈춤
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGlow(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // body 스크롤 잠금
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // 메뉴 닫힐 때 드롭다운도 닫기
  useEffect(() => {
    if (!isOpen) {
      setServiceDropdownOpen(false);
    }
  }, [isOpen]);

  const handleNavigate = useCallback((target: string) => {
    setIsOpen(false);
    setServiceDropdownOpen(false);
    if (target === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    }
  }, []);

  const handleServiceClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setServiceDropdownOpen((prev) => !prev);
  }, []);

  return (
    <>
      {/* 햄버거 버튼 - 오른쪽 상단 고정 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-5 right-5 z-[60] w-11 h-11 flex flex-col items-center justify-center gap-[6px] transition-all duration-500 rounded-sm ${
          isOpen
            ? "bg-transparent border-transparent"
            : scrolled
              ? "bg-[#16171C]/80 backdrop-blur-sm border-[1.5px] border-[rgba(240,239,233,0.10)]"
              : "bg-[#0D0E12]/50 backdrop-blur-sm border-[1.5px] border-[rgba(240,239,233,0.10)]"
        } ${showGlow && !isOpen ? "animate-menu-glow" : ""}`}
        style={{
          boxShadow: showGlow && !isOpen ? undefined : "none",
        }}
        aria-label="메뉴 열기"
      >
        <span
          className={`block h-[1.5px] rounded-full transition-all duration-300 ease-out ${
            isOpen
              ? "w-5 bg-[#F0EFE9] rotate-45 translate-y-[3.75px]"
              : "w-5 bg-[#F0EFE9]"
          }`}
        />
        <span
          className={`block h-[1.5px] rounded-full transition-all duration-300 ease-out ${
            isOpen
              ? "w-5 bg-[#F0EFE9] -rotate-45 -translate-y-[3.75px]"
              : "w-3.5 bg-[#F0EFE9] ml-auto"
          }`}
        />
      </button>

      {/* PC: 나의 예식 준비 현황 (햄버거 왼쪽 16px, ≥1024px) */}
      <MyWeddingButton
        className={`fixed top-[26px] right-[80px] z-[60] transition-all duration-500 ${
          scrolled && !isOpen ? "mw-btn--scrolled" : ""
        }`}
      />

      {/* 풀스크린 메뉴 오버레이 */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ease-out ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* 배경 - 클릭 시 드롭다운 닫기 */}
        <div
          className={`absolute inset-0 bg-[#0D0E12]/95 backdrop-blur-md transition-opacity duration-500 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => {
            if (serviceDropdownOpen) {
              setServiceDropdownOpen(false);
            } else {
              setIsOpen(false);
            }
          }}
        />

        {/* 메뉴 콘텐츠 */}
        <div className="relative z-10 h-full flex flex-col items-center overflow-y-auto overscroll-contain py-16">
          {/* 브랜드 */}
          <div
            className={`shrink-0 mt-auto mb-12 transition-all duration-500 delay-100 ${
              isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p
              className="text-[#c9a96e] text-[13px] tracking-[0.36em] uppercase text-center"
              style={{ fontFamily: "var(--font-display-en)" }}
            >
              INUSMUSIC
            </p>
            <div className="w-8 h-px bg-[rgba(240,239,233,0.10)] mx-auto mt-3" />
          </div>

          {/* 모바일(≤1023px): 나의 예식 준비 현황 카드 */}
          <div
            className={`shrink-0 w-full max-w-[22rem] px-5 transition-all duration-500 delay-100 lg:hidden ${
              isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <MyWeddingCard />
          </div>

          {/* 메뉴 아이템 */}
          <nav className="shrink-0 flex flex-col items-center gap-1" ref={dropdownRef}>
            {menuItems.map((item, i) => (
              <div key={item.target} className="relative">
                {item.hasDropdown ? (
                  <>
                    {/* 서비스 메뉴 - 드롭다운 토글 버튼 */}
                    <button
                      onClick={handleServiceClick}
                      className={`group px-8 py-3 transition-all duration-500 flex items-center gap-2 ${
                        isOpen
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-6"
                      }`}
                      style={{
                        transitionDelay: isOpen ? `${150 + i * 60}ms` : "0ms",
                      }}
                    >
                      <span
                        className={`t3 en transition-colors duration-300 ${
                          serviceDropdownOpen ? "text-[#5BBCB4]" : "text-[#F0EFE9]/85 group-hover:text-[#5BBCB4]"
                        }`}
                      >
                        {item.label}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-all duration-300 ${
                          serviceDropdownOpen
                            ? "text-[#5BBCB4] rotate-180"
                            : "text-[#5BBCB4]/85 group-hover:text-[#5BBCB4]"
                        }`}
                      />
                      <div className={`absolute bottom-2 left-8 right-8 h-px bg-[#5BBCB4]/60 transition-all duration-300 ${serviceDropdownOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                    </button>

                    {/* 드롭다운 목록 */}
                    <div
                      className={`overflow-hidden transition-all duration-400 ease-out ${
                        serviceDropdownOpen
                          ? "max-h-[560px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-0 py-2 px-4">
                        {serviceDropdownItems.map((svc, si) => (
                          <a
                            key={si}
                            href={svc.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group w-full text-center py-2.5 px-6 transition-all duration-300 ${
                              serviceDropdownOpen
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-2"
                            }`}
                            style={{
                              transitionDelay: serviceDropdownOpen
                                ? `${si * 40}ms`
                                : "0ms",
                            }}
                            onClick={() => setIsOpen(false)}
                          >
                            <span
                              className="t7 inline-flex items-center gap-1.5 text-[#F0EFE9]/80 group-hover:text-[#5BBCB4] transition-colors duration-300"
                            >
                              {svc.label}
                              {svc.isNew && (
                                <span className="t8 px-1.5 py-0.5 rounded-full bg-[#c9a96e] text-[#1C1B19]">
                                  NEW
                                </span>
                              )}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <button
                    onClick={() => handleNavigate(item.target)}
                    className={`group px-8 py-3 transition-all duration-500 ${
                      isOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                    style={{
                      transitionDelay: isOpen ? `${150 + i * 60}ms` : "0ms",
                    }}
                  >
                    <span
                      className="t3 en text-[#F0EFE9]/85 group-hover:text-[#5BBCB4] transition-colors duration-300"
                    >
                      {item.label}
                    </span>
                    <div className="w-0 group-hover:w-full h-px bg-[#5BBCB4]/60 mx-auto mt-1 transition-all duration-300" />
                  </button>
                )}
              </div>
            ))}
          </nav>

          {/* 하단 연락처 */}
          <div
            className={`shrink-0 mt-14 mb-auto text-center transition-all duration-500 delay-500 ${
              isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="w-8 h-px bg-[rgba(240,239,233,0.10)] mx-auto mb-4" />
            <a
              href="https://pf.kakao.com/_wxovaM/chat"
              target="_blank"
              rel="noopener noreferrer"
              className="tx-y inline-block b2 text-[#5BBCB4]/85 uppercase hover:text-[#5BBCB4] transition-colors duration-300"
            >
              카카오톡 상담
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
