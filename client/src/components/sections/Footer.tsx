/**
 * Design: Minimal dark footer with gold accents + 사업자 정보
 */
export default function Footer() {
  return (
    <footer className="bg-[#0D0E12] py-12 border-t border-[rgba(240,239,233,0.10)]">
      <div className="container text-center">
        <p
          className="text-[#c9a96e] text-lg mb-2 tracking-wider"
          style={{ fontFamily: "var(--font-display-en)" }}
        >
          INUS MUSIC
        </p>
        <p className="lbl text-[#F0EFE9]/80 uppercase mb-6">
          Classical Performance
        </p>
        <div className="gold-divider w-12 mx-auto mb-6" />

        <div className="t7 flex items-center justify-center gap-4 mb-6">
          <a href="https://pf.kakao.com/_wxovaM/chat" target="_blank" rel="noopener noreferrer" className="tx-y text-[#F0EFE9]/80 hover:text-[#5BBCB4] transition-colors">
            카카오톡 상담
          </a>
          <span className="text-[#F0EFE9]/15">|</span>
          <a href="tel:02-423-2772" className="tx-y text-[#F0EFE9]/80 hover:text-[#5BBCB4] transition-colors">
            02-423-2772
          </a>
        </div>

        {/* 사업자 정보 */}
        <div className="t7 text-[#F0EFE9]/80 space-y-1 mb-6">
          <p>대표자: 신유진 | 사업자번호: 299-90-00178</p>
          <p>사무실 주소: 서울 광진구 자양로 165 4층</p>
          <p>TEL: 02-423-2772</p>
        </div>

        <p className="t7 text-[#F0EFE9]/80">
          © 2015-2026 INUS MUSIC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
