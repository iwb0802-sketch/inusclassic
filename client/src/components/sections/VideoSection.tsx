/**
 * Design: Dark section — 베뉴 중심 영상 포트폴리오 (인라인 재생)
 * 세로·가로 영상을 같은 크기 스테이지에서 원본 비율로 보여 줍니다.
 */
import VenueVideoGallery, { type VenueVideo, type VenueVideoTheme } from "@/components/VenueVideoGallery";

const venueVideos: VenueVideo[] = [
  { id: "PCQ4U1WnBLc", orientation: "portrait", venue: "신라호텔 영빈관", scene: "야외예식 화촉점화", ensemble: "피아노 4중주", song: "\u201CWhen You Wish Upon a Star\u201D" },
  { id: "dSX94mvOqGI", orientation: "landscape", venue: "조선팰리스", scene: "행진곡", ensemble: "피아노 4중주", song: "\u201CHave a Nice Day\u201D" },
  { id: "fGsZB_SS9ZA", orientation: "portrait", venue: "콘래드 서울", scene: "신랑 입장", ensemble: "피아노 4중주", song: "\u201CDeparture\u201D (GOOD LUCK!! OST)" },
  { id: "G2A2M9HtpuM", orientation: "portrait", venue: "엘타워", scene: "식전 연주", ensemble: "피아노 5중주(트럼펫 포함)", song: "\u201CYou\u2019ve Got a Friend in Me\u201D (Toy Story OST)" },
  { id: "bjFJhq_bJfw", orientation: "landscape", venue: "그랜드 인터컨티넨탈 서울 파르나스", scene: "화촉 점화", ensemble: "피아노 5중주", song: "\u3008유생들의 나날\u3009" },
  { id: "AKXF7i9nbYU", orientation: "portrait", venue: "서울드래곤시티", scene: "신부 입장", ensemble: "피아노 3중주", song: "\u201CWagner Bridal Chorus\u201D" },
];

const venueTheme: VenueVideoTheme = {
  accent: "#c9a96e",
  text: "#f8f4ef",
  muted: "rgba(248,244,239,0.55)",
  cardBg: "rgba(255,255,255,0.025)",
  border: "rgba(201,169,110,0.16)",
  borderHover: "rgba(201,169,110,0.42)",
  serif: "'Noto Serif KR', serif",
  radius: "0px",
  tint: "rgba(14,16,24,0.6)",
};

export default function VideoSection() {
  return (
    <section id="videos" className="section-dark py-20 md:py-28">
      <div className="container">
        <div className="fade-in-up text-center mb-16">
          <p className="text-[#c9a96e] tracking-[0.2em] text-xs uppercase mb-3">Performance Video</p>
          <h2
            className="text-2xl md:text-3xl text-[#f8f4ef] mb-4"
            style={{ fontFamily: "'Noto Serif KR', serif", fontWeight: 500 }}
          >
            연주 영상
          </h2>
          <p className="text-[#f8f4ef]/50 text-sm">실제 예식 현장의 연주를 확인하세요</p>
          <div className="gold-divider w-16 mx-auto mt-6" />
        </div>

        <VenueVideoGallery videos={venueVideos} theme={venueTheme} cardClassName="fade-in-up" staggerMs={120} />
      </div>
    </section>
  );
}
