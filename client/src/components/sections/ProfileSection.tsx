import { useState, type ReactNode } from "react";

/**
 * Design: Dark section with performer profiles
 * 수정: 프로필 사진 크기 축소하여 화질 보완 (원형 작은 사이즈)
 */
/** 의미 단위 덩어리: 줄바꿈이 필요하면 덩어리 사이에서만 일어난다 */
function Chunk({ children }: { children: ReactNode }) {
  return <span className="inline-block whitespace-nowrap">{children}</span>;
}

/** 줄바꿈 보호: 괄호·따옴표 안은 한 덩어리(+뒤따르는 짧은 말), 마지막 두 단어는 붙여서 한두 글자만 다음 줄에 남는 현상 방지 */
function protect(text: string): ReactNode {
  const NB = "\u00a0";
  const segs = text.split(/(\([^)]*\)|‘[^’]*’)/).filter((x) => x !== "");
  const isGroup = (x: string) => /^(\(|‘)/.test(x);
  const out: ReactNode[] = [];
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    if (isGroup(seg)) {
      const next = segs[i + 1];
      const tail = next !== undefined && !isGroup(next) && next.trim().split(/\s+/).length === 1 ? next.replace(/^ /, NB) : "";
      out.push(<span key={i} className="whitespace-nowrap">{seg + tail}</span>);
      if (tail) i++;
    } else {
      const w = seg.split(" ");
      out.push(w.length >= 2 && !seg.includes(NB) && i === segs.length - 1 ? [...w.slice(0, -2), w.slice(-2).join(NB)].join(" ") : seg);
    }
  }
  return out.length === 1 ? out[0] : <>{out}</>;
}

/** 이력 한 줄: 가운뎃점은 고정, 두 줄이 되면 내어쓰기로 정렬. "A · B" 형태는 A/B를 덩어리로 유지 */
function Cred({ children }: { children: string }) {
  const parts = children.split(" · ");
  return (
    <p className="t7 text-[#F0EFE9]/80 break-keep flex gap-1.5" style={{ wordBreak: "keep-all" }}>
      <span aria-hidden="true" className="shrink-0">·</span>
      <span className="min-w-0">
        {parts.map((t, i) => (
          <span key={i}>
            {i > 0 && "\u00a0· "}
            <span className="inline">{i === parts.length - 1 ? protect(t) : t}</span>
          </span>
        ))}
      </span>
    </p>
  );
}

type Performer = {
  nameKr: string;
  nameEn: string;
  instrument: string;
  instrumentKr: string;
  image: string;
  photoFilter: string;
  objectPosition?: string;
  credentials: string[];
};

function PerformerCard({ profile, delay = 0, reveal = true }: { profile: Performer; delay?: number; reveal?: boolean }) {
  return (
    <div
      className={`${reveal ? "fade-in-up " : ""}border border-[rgba(240,239,233,0.10)] overflow-hidden group hover:border-[#5BBCB4]/40 transition-all duration-500 text-center p-6`}
      style={reveal ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {/* Circular Photo - small to preserve quality */}
      <div className="w-24 h-24 mx-auto mb-5 rounded-full overflow-hidden border-2 border-[rgba(240,239,233,0.10)] group-hover:border-[#5BBCB4]/60 transition-all duration-500">
        <img
          src={profile.image}
          alt={profile.nameKr}
          className="w-full h-full object-cover"
          style={{ objectPosition: profile.objectPosition ?? "center 20%", filter: profile.photoFilter }}
        />
      </div>

      <p className="t7 text-[#c9a96e] mb-1">{profile.nameEn}</p>
      <p className="t7 text-[#F0EFE9]/80 mb-2">{profile.instrumentKr}</p>

      <h3 className="t3 en text-[#F0EFE9] mb-1">{profile.nameKr}</h3>
      <p className="t7 text-[#c9a96e]/85 mb-5">{profile.instrument}</p>

      <div className="text-left space-y-2.5 mb-4">
        {profile.credentials.map((cred, j) => (
          <Cred key={j}>{cred}</Cred>
        ))}
      </div>
    </div>
  );
}

export default function ProfileSection() {
  const teamManager = {
    nameKr: "민소리",
    nameEn: "Min, So-Ri",
    role: "클래식팀장",
    image: "/images/min-hyanghye.jpg",
    credentials: [
      "웨딩·행사 연주 경력 10년 이상",
      "코리아나챔버오케스트라 협연",
      "Bel di music 상임반주자",
      "예능음악신문사 전국음악콩쿠르 최우수상",
      "GML 음악콩쿠르 최우수상 외 다수 콩쿠르 입상",
      "세종예술문화협회 콩쿠르 입상",
      "반주학과 졸업",
    ],
  };

  const featuredPerformers: Performer[] = [
    {
      nameKr: "정다슬",
      nameEn: "Jung, Da-Seul",
      instrument: "Piano",
      instrumentKr: "피아노 연주자",
      image: "/images/jung-daseul.jpg",
      photoFilter: "grayscale(100%) contrast(1.2) brightness(0.95)",
      objectPosition: "center center",
      credentials: [
        "웨딩·행사 연주 경력 8년 이상",
        "미국 버클리 음악대학(Berklee College of Music) 졸업",
        "피아노 퍼포먼스 · Contemporary Writing & Production 복수 전공",
        "중앙대학교 국악작곡 전공 졸업 · 대학원 수료",
        "국립국악원 예악당 중앙대 국악대학 50주년 기념 연주회 참여",
        "Berklee Performance Center ‘Idolos Latinos 2020’ 공연",
        "Sheila Jordan 마스터클래스 참여 및 공연",
      ],
    },
    {
      nameKr: "전규정",
      nameEn: "Jeon, Gyu-Jeong",
      instrument: "Cello",
      instrumentKr: "첼로 연주자",
      image: "/images/jeon-gyujeong.jpg",
      photoFilter: "grayscale(100%) contrast(1.05) brightness(0.82)",
      objectPosition: "center center",
      credentials: [
        "웨딩·행사 연주 경력 8년 이상",
        "선화예술고등학교 · 성신여자대학교 졸업, 대학원 수료",
        "루마니아 국립챔버오케스트라 협연",
        "국립극장 창작오페라 ‘아랑’ 연주",
        "국립극장 뮤지컬 ‘태백산맥’ 연주",
        "예술의전당 연극 ‘햄릿’ 연주",
        "성신여대 현악챔버오케스트라 · 마드리실내악단 협연",
      ],
    },
    {
      nameKr: "김한나",
      nameEn: "Kim, Han-Na",
      instrument: "Violin",
      instrumentKr: "바이올린 연주자",
      image: "/images/kim-hanna.jpg",
      photoFilter: "grayscale(100%) contrast(1.05)",
      objectPosition: "center center",
      credentials: [
        "웨딩·행사 연주 경력 8년 이상",
        "경기예술고등학교 · 단국대학교 관현악과 졸업",
        "원주시립교향악단 객원 역임",
        "제주시립교향악단 객원 역임",
        "단국대학교 협주곡의 밤 협연",
        "인천국제공항 찾아가는 음악회 앙상블 활동",
        "음악교육신문사 콩쿠르 입상",
      ],
    },
  ];

  const morePerformers: Performer[] = [
    {
      nameKr: "강다연",
      nameEn: "Kang, Da-Yeon",
      instrument: "Cello",
      instrumentKr: "첼로 연주자",
      image: "/images/kang-dayeon.jpg",
      photoFilter: "grayscale(100%) contrast(1.05)",
      credentials: [
        "웨딩·행사 연주 경력 8년 이상",
        "국민대학교 대학원 석사 졸업",
        "예전예술기획 콩쿠르 입상",
      ],
    },
    {
      nameKr: "김슬지",
      nameEn: "Kim, Seul-Ji",
      instrument: "Piano",
      instrumentKr: "피아노 연주자",
      image: "/images/kim-seulji.jpg",
      photoFilter: "grayscale(100%) contrast(1.05) brightness(1.55)",
      credentials: [
        "웨딩·행사 연주 경력 8년 이상",
        "숙명여자대학교 졸업",
        "예전예술기획 콩쿠르 입상",
      ],
    },
    {
      nameKr: "이연지",
      nameEn: "Lee, Yeon-Ji",
      instrument: "Violin",
      instrumentKr: "바이올린 연주자",
      image: "/images/lee-yeonji.jpg",
      photoFilter: "grayscale(100%) contrast(1.05) brightness(0.85)",
      credentials: [
        "웨딩·행사 연주 경력 8년 이상",
        "이너스뮤직 메인 바이올리니스트로 5년간 활동",
        "코리아나챔버오케스트라 협연",
        "선화예고 · 숙명여자대학교 졸업",
        "세종예술문화협회 · J&R 콩쿠르 입상",
      ],
    },
  ];

  const [showMore, setShowMore] = useState(false);

  return (
    <section id="profile" className="section-dark py-16 md:py-20">
      <div className="container">
        {/* Team Manager */}
        <div className="fade-in-up text-center mb-10">
          <p className="lbl lbl-mb text-[#c9a96e] uppercase mb-3">Classic Team Manager Profile</p>
          <h2
            className="t2 text-[#F0EFE9] mb-4"
          >
            이너스뮤직 클래식팀장 프로필
          </h2>
          <div className="gold-divider w-16 mx-auto" />
        </div>

        {/* Manager Card - compact with smaller circular photo */}
        <div className="fade-in-up max-w-lg mx-auto mb-16">
          <div className="border border-[rgba(240,239,233,0.10)] p-7 text-center">
            {/* Circular Photo - small to preserve quality */}
            <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[rgba(240,239,233,0.10)]  ">
              <img
                src={teamManager.image}
                alt={teamManager.nameKr}
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 20%", filter: "grayscale(100%) contrast(1.05)" }}
              />
            </div>

            <p className="t7 text-[#c9a96e] mb-1">
              {teamManager.nameEn}
            </p>
            <h3 className="t3 en text-[#F0EFE9] mb-1">
              {teamManager.nameKr}
            </h3>
            <p className="t7 text-[#c9a96e]/85 mb-6">{teamManager.role}</p>

            <div className="text-left max-w-xs mx-auto space-y-1.5 mb-5">
              {teamManager.credentials.map((cred, j) => (
                <Cred key={j}>{cred}</Cred>
              ))}
            </div>

          </div>
        </div>

        {/* Performers */}
        <div className="fade-in-up text-center mb-10">
          <p className="lbl lbl-mb text-[#c9a96e] uppercase mb-3">Classic Team Profile</p>
          <h2
            className="t2 text-[#F0EFE9] mb-5 break-keep"
            style={{ wordBreak: "keep-all" }}
          >
            이너스뮤직 클래식<br className="sm:hidden" /> 대표 연주자 라인업
          </h2>

          <p className="t7 text-[#F0EFE9]/80 max-w-2xl mx-auto mb-3 break-keep" style={{ wordBreak: "keep-all" }}>
            <Chunk>국내외 음악대학 출신으로</Chunk>{" "}
            <Chunk>해외 오케스트라 협연,</Chunk>{" "}
            <Chunk>국립극장·예술의전당 공연 등</Chunk>{" "}
            <Chunk>풍부한 무대 경험을 갖춘 연주자들이 함께합니다.</Chunk>
          </p>
          <p className="t7 text-[#F0EFE9]/80 max-w-2xl mx-auto mb-6 break-keep" style={{ wordBreak: "keep-all" }}>
            <Chunk>대표 연주자 모두 8년 이상의 웨딩·행사 연주 경력을 바탕으로</Chunk>{" "}
            <Chunk>예식의 흐름을 섬세하게 이해하고,</Chunk>{" "}
            <Chunk>다양한 현장 상황에 능숙하게 대응합니다.</Chunk>
          </p>

          {/* 보유 연주자 규모 스탯 배지 */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-[rgba(240,239,233,0.10)] rounded-full bg-[#c9a96e]/5 mb-2">
            <span
              className="t3 en text-[#c9a96e]"
            >
              100+
            </span>
            <span className="t7 text-[#F0EFE9]/80">
              명의 검증된 클래식 연주자 보유
            </span>
          </div>

          <p className="t7 text-[#F0EFE9]/80 max-w-2xl mx-auto mt-4 break-keep" style={{ wordBreak: "keep-all" }}>
            <Chunk>모든 연주는 현역 전문 연주자가 담당하며,</Chunk>{" "}
            <Chunk>학생 연주자는 배정하지 않습니다.</Chunk>{" "}
            <Chunk>요청하시는 고객께는 예식 주간에</Chunk>{" "}
            <Chunk>실제 배정된 연주자의 프로필을 제공해 드립니다.</Chunk>
          </p>

          <div className="gold-divider w-16 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {featuredPerformers.map((profile, i) => (
            <PerformerCard key={profile.nameKr} profile={profile} delay={i * 120} />
          ))}
        </div>

        {/* 대표 연주자 더 보기 / 접기 */}
        <div className="text-center mt-8">
          <button
            type="button"
            onClick={() => setShowMore((v) => !v)}
            aria-expanded={showMore}
            aria-controls="more-performers"
            className="t7 inline-flex items-center justify-center px-7 py-3 min-h-[44px] border border-[#c9a96e]/40 text-[#c9a96e] rounded-full bg-[#c9a96e]/5 hover:bg-[#c9a96e]/10 hover:border-[#c9a96e]/70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#c9a96e] transition-colors duration-500"
          >
            {showMore ? "대표 연주자 접기 ↑" : "대표 연주자 더 보기 ↓"}
          </button>
        </div>

        {/* 접이식 영역: 높이·투명도만 부드럽게 전환 */}
        <div
          id="more-performers"
          className="max-w-5xl mx-auto"
          style={{
            display: "grid",
            gridTemplateRows: showMore ? "1fr" : "0fr",
            opacity: showMore ? 1 : 0,
            visibility: showMore ? "visible" : "hidden",
            transition: showMore
              ? "grid-template-rows 700ms cubic-bezier(0.23, 1, 0.32, 1), opacity 600ms ease 120ms, visibility 0s"
              : "grid-template-rows 600ms cubic-bezier(0.23, 1, 0.32, 1), opacity 300ms ease, visibility 0s linear 600ms",
          }}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 items-stretch">
              {morePerformers.map((profile) => (
                <PerformerCard key={profile.nameKr} profile={profile} reveal={false} />
              ))}
            </div>
          </div>
        </div>

        {/* 100인 이상 보유 안내 문장 */}
        <p className="t7 fade-in-up text-center text-[#F0EFE9]/80 max-w-2xl mx-auto mt-8 break-keep" style={{ wordBreak: "keep-all" }}>
          위 프로필은 이너스뮤직 클래식팀의 대표 연주자입니다. 첼로·바이올린·피아노·플룻 등 편성별로{" "}
          <span className="text-[#5BBCB4]">검증된 100인 이상의 연주자&nbsp;풀</span>을 보유하고 있으며, 예식 인원과 편성 규모에 맞춰 최적의 연주자를 배정합니다.
        </p>
      </div>
    </section>
  );
}
