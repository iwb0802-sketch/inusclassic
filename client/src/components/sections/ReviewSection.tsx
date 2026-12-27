/**
 * Design: Light section with review image slider
 * Auto-sliding every 3-4 seconds + "전체 후기 보기" button
 */
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, ExternalLink } from "lucide-react";

export default function ReviewSection() {
  const reviewImages = [
    { src: "/images/review1.jpg", alt: "고객 후기 1" },
    { src: "/images/review2.jpg", alt: "고객 후기 2" },
    { src: "/images/review3.jpg", alt: "고객 후기 3" },
    { src: "/images/review4.jpg", alt: "고객 후기 4" },
    { src: "/images/review5.jpg", alt: "고객 후기 5" },
    { src: "/images/review6.jpg", alt: "고객 후기 6" },
  ];

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % reviewImages.length);
  }, [reviewImages.length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + reviewImages.length) % reviewImages.length);
  }, [reviewImages.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 3500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section id="reviews" className="section-light py-20 md:py-28">
      <div className="container">
        <div className="fade-in-up text-center mb-12">
          <p className="lbl lbl-mb text-[#8A6F3E] uppercase mb-3">Real Reviews</p>
          <h2
            className="t2 en text-[#1C1B19] mb-2"
          >
            Real Moments. Real Reviews.
          </h2>
          <p className="t7 text-[#1C1B19]/70 mt-2">
            INUS MUSIC Classical Performance Archive
          </p>
          <p className="t7 text-[#1C1B19]/70 mt-3 break-keep" style={{ wordBreak: "keep-all" }}>
            이너스뮤직 누적 후기&nbsp;5,000+ 중 일부를 소개합니다
          </p>
          <div className="gold-divider w-16 mx-auto mt-6" />
        </div>

        {/* Image Slider */}
        <div
          className="fade-in-up relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative overflow-hidden border border-[#DED9CE]">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {reviewImages.map((img, i) => (
                <div key={i} className="w-full flex-shrink-0">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="w-full h-auto object-contain bg-white"
                  />
                </div>
              ))}
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevSlide}
              aria-label="이전 후기"
              className="tx absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white border border-[#DED9CE] flex items-center justify-center transition-all duration-200 "
            >
              <ChevronLeft className="w-5 h-5 text-[#1C1B19]" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="다음 후기"
              className="tx absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white border border-[#DED9CE] flex items-center justify-center transition-all duration-200 "
            >
              <ChevronRight className="w-5 h-5 text-[#1C1B19]" />
            </button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center items-center mt-3">
            {reviewImages.map((_, i) => (
              <button
                key={i}
                aria-label={`후기 ${i + 1}번`}
                onClick={() => setCurrent(i)}
                className="h-11 px-2 flex items-center justify-center"
              >
                <span
                  className={`block w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-[#5BBCB4] w-6 text-[#0D0E12]" : "bg-[#C9A96E]/25"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Rating + CTA */}
        <div className="fade-in-up text-center mt-10 space-y-5" style={{ transitionDelay: "200ms" }}>
          <div className="inline-flex items-center gap-2 text-[#8A6F3E]">
            <Star className="w-4 h-4 fill-[#8A6F3E]" />
            <span className="t7">웨딩 연주 평점 5.0</span>
          </div>
          <div>
            <a
              href="http://musicin.godohosting.com/bbs/board.php?bo_table=forum"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] b1 inline-flex items-center gap-2 px-6 py-3 border border-[#DED9CE] text-[#8A6F3E] hover:bg-[#C9A96E] hover:text-[#0D0E12] transition-all duration-500"
            >
              실제 고객 후기 전체보기
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
