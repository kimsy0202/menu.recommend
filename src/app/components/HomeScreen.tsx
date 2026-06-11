import type { Screen } from '../App';
import type { HistoryEntry } from '../App';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  recentHistory: HistoryEntry[];
}

export function HomeScreen({ onNavigate, recentHistory }: HomeScreenProps) {
  return (
    <div
      className="min-h-full flex flex-col pb-[40px] relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FAF8F2 0%, #F4ECE1 50%, #EAE0CE 100%)' }}
    >
      {/* ── Background ambient orbs (Aurora Mesh Glow) ── */}
      <div
        className="absolute pointer-events-none transition-all duration-1000"
        style={{
          top: '-80px', left: '-80px',
          width: '320px', height: '320px',
          background: 'radial-gradient(circle, rgba(255,215,0,0.25) 0%, rgba(255,165,0,0.1) 50%, transparent 80%)',
          filter: 'blur(35px)', zIndex: 0,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '100px', right: '-100px',
          width: '360px', height: '360px',
          background: 'radial-gradient(circle, rgba(255,107,53,0.12) 0%, rgba(255,225,53,0.04) 60%, transparent 80%)',
          filter: 'blur(40px)', zIndex: 0,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: '35%', left: '25%',
          width: '240px', height: '240px',
          background: 'radial-gradient(circle, rgba(129,230,217,0.08) 0%, transparent 75%)',
          filter: 'blur(30px)', zIndex: 0,
        }}
      />

      {/* ── Header ── */}
      <div className="relative z-10 px-[24px] pt-[56px] pb-[28px]">
        <div className="flex items-center gap-[12px] mb-[6px]">
          <div
            className="flex items-center justify-center rounded-[18px] transition-transform duration-300 hover:rotate-[15deg]"
            style={{
              width: '48px', height: '48px',
              background: 'linear-gradient(135deg, #FFE135 0%, #FF9F00 100%)',
              boxShadow: '0 6px 20px rgba(255,159,0,0.4)',
            }}
          >
            <span style={{ fontSize: '26px', lineHeight: 1 }}>🍽️</span>
          </div>
          <div>
            <h1
              style={{
                fontFamily: "'Outfit', 'Pretendard', 'Inter', sans-serif",
                fontSize: '34px',
                fontWeight: 900,
                letterSpacing: '-1.4px',
                lineHeight: 1,
                color: '#1A1A1A',
                margin: 0,
              }}
            >
              메뉴픽
            </h1>
            <p
              style={{
                fontFamily: "'Outfit', 'Inter', sans-serif",
                fontSize: '11px',
                fontWeight: 800,
                color: '#FF9F00',
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                margin: '2px 0 0 0',
              }}
            >
              Smart Menu Picker
            </p>
          </div>
        </div>
        <p
          style={{
            fontFamily: "'Pretendard', 'Inter', sans-serif",
            fontSize: '14px',
            color: '#5C5651',
            fontWeight: 600,
            lineHeight: 1.6,
            marginTop: '16px',
            letterSpacing: '-0.3px',
          }}
        >
          선택 장애 탈출! 오늘 당신의 식사를 더욱 완벽하게 ✨
        </p>
      </div>

      {/* ── Quick Action Banner (Glow Bordered Glassmorphism) ── */}
      <div className="px-[24px] mb-[24px] relative z-10">
        <button
          id="home-quick-roulette-btn"
          onClick={() => onNavigate('roulette')}
          className="w-full rounded-[24px] overflow-hidden relative cursor-pointer border-none text-left transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_16px_36px_rgba(0,0,0,0.25)] active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #1C1C1E 0%, #2D2D30 60%, #1C1C1E 100%)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.1)',
            padding: '22px 24px',
          }}
        >
          {/* Neon Glow border light effect */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[24px]"
            style={{
              border: '1.5px solid rgba(255,225,53,0.15)',
            }}
          />
          {/* subtle grain overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
              opacity: 0.3,
            }}
          />
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="flex items-center gap-[6px] mb-[6px]">
                <span
                  className="px-[9px] py-[3.5px] rounded-full animate-pulse"
                  style={{
                    backgroundColor: '#FFE135',
                    fontFamily: "'Outfit', 'Inter', sans-serif",
                    fontSize: '10px',
                    fontWeight: 900,
                    color: '#111111',
                    letterSpacing: '0.8px',
                    boxShadow: '0 2px 8px rgba(255,225,53,0.4)',
                  }}
                >
                  ⚡ QUICK PICK
                </span>
              </div>
              <p
                style={{
                  fontFamily: "'Outfit', 'Pretendard', sans-serif",
                  fontSize: '21px',
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '-0.5px',
                  margin: 0,
                  lineHeight: 1.25,
                }}
              >
                10초 완성 랜덤 룰렛
              </p>
              <p
                style={{
                  fontFamily: "'Pretendard', 'Inter', sans-serif",
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.6)',
                  margin: '6px 0 0 0',
                  fontWeight: 500,
                }}
              >
                빠르고 확실하게 한 끼 메뉴 결정하기!
              </p>
            </div>
            <div
              className="flex items-center justify-center rounded-[20px] shrink-0 transition-transform duration-300 hover:scale-110"
              style={{
                width: '60px', height: '60px',
                background: 'linear-gradient(135deg, #FFE135 0%, #FF9F00 100%)',
                boxShadow: '0 8px 24px rgba(255,159,0,0.5)',
                fontSize: '28px',
              }}
            >
              🎰
            </div>
          </div>
        </button>
      </div>

      {/* ── Feature Cards 2×2 Grid ── */}
      <div className="px-[24px] mb-[26px] relative z-10">
        <p
          style={{
            fontFamily: "'Outfit', 'Inter', sans-serif",
            fontSize: '11px',
            fontWeight: 900,
            color: '#9E978C',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '14px',
          }}
        >
          핵심 탐색 메뉴
        </p>
        <div className="grid grid-cols-2 gap-[14px]">
          {/* Card 1 - Situation */}
          <button
            id="home-situation-btn"
            onClick={() => onNavigate('situation')}
            className="rounded-[24px] text-left cursor-pointer border-none transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_12px_28px_rgba(255,159,0,0.35)] active:scale-[0.96]"
            style={{
              background: 'linear-gradient(145deg, #FFE135 0%, #FFA800 100%)',
              padding: '22px 20px',
              minHeight: '156px',
              boxShadow: '0 8px 24px rgba(255,168,0,0.25), inset 0 1px 0 rgba(255,255,255,0.25)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              className="absolute"
              style={{
                top: '-25px', right: '-25px',
                width: '90px', height: '90px',
                backgroundColor: 'rgba(255,255,255,0.22)',
                borderRadius: '50%',
              }}
            />
            <span style={{ fontSize: '36px', display: 'block', marginBottom: '14px', lineHeight: 1 }}>🎯</span>
            <span
              style={{
                fontFamily: "'Pretendard', 'Outfit', sans-serif",
                fontSize: '16px',
                fontWeight: 900,
                color: '#111111',
                letterSpacing: '-0.4px',
                display: 'block',
                marginBottom: '4px',
              }}
            >
              상황 맞춤 추천
            </span>
            <span
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '11px',
                fontWeight: 600,
                color: 'rgba(17,17,17,0.6)',
                display: 'block',
                lineHeight: 1.4,
              }}
            >
              취향, 가격, 상황에 딱 맞는 맞춤 추천
            </span>
          </button>

          {/* Card 2 - Exclude */}
          <button
            id="home-exclude-btn"
            onClick={() => onNavigate('exclude')}
            className="rounded-[24px] text-left cursor-pointer border-none transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] active:scale-[0.96]"
            style={{
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(20px)',
              padding: '22px 20px',
              minHeight: '156px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.02), inset 0 1px 0 rgba(255,255,255,0.5)',
              border: '1.5px solid rgba(255,255,255,0.6)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              className="absolute"
              style={{
                top: '-25px', right: '-25px',
                width: '90px', height: '90px',
                backgroundColor: 'rgba(0,0,0,0.02)',
                borderRadius: '50%',
              }}
            />
            <span style={{ fontSize: '36px', display: 'block', marginBottom: '14px', lineHeight: 1 }}>🚫</span>
            <span
              style={{
                fontFamily: "'Pretendard', 'Outfit', sans-serif",
                fontSize: '16px',
                fontWeight: 900,
                color: '#1A1A1A',
                letterSpacing: '-0.4px',
                display: 'block',
                marginBottom: '4px',
              }}
            >
              제외 메뉴 설정
            </span>
            <span
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '11px',
                fontWeight: 600,
                color: '#7C756E',
                display: 'block',
                lineHeight: 1.4,
              }}
            >
              싫어하거나 최근 먹은 메뉴 필터링
            </span>
          </button>

          {/* Card 3 - History */}
          <button
            id="home-history-btn"
            onClick={() => onNavigate('history')}
            className="rounded-[24px] text-left cursor-pointer border-none transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] active:scale-[0.96]"
            style={{
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(20px)',
              padding: '22px 20px',
              minHeight: '156px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.02), inset 0 1px 0 rgba(255,255,255,0.5)',
              border: '1.5px solid rgba(255,255,255,0.6)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              className="absolute"
              style={{
                top: '-25px', right: '-25px',
                width: '90px', height: '90px',
                backgroundColor: 'rgba(0,0,0,0.02)',
                borderRadius: '50%',
              }}
            />
            <span style={{ fontSize: '36px', display: 'block', marginBottom: '14px', lineHeight: 1 }}>📋</span>
            <span
              style={{
                fontFamily: "'Pretendard', 'Outfit', sans-serif",
                fontSize: '16px',
                fontWeight: 900,
                color: '#1A1A1A',
                letterSpacing: '-0.4px',
                display: 'block',
                marginBottom: '4px',
              }}
            >
              최근 추천 기록
            </span>
            <span
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '11px',
                fontWeight: 600,
                color: '#7C756E',
                display: 'block',
                lineHeight: 1.4,
              }}
            >
              지금까지 매칭된 한 끼 히스토리
            </span>
          </button>

          {/* Card 4 - Stats/Info (Glow Dark Card) */}
          <div
            className="rounded-[24px] transition-all duration-300"
            style={{
              background: 'linear-gradient(145deg, #1C1C1E 0%, #252528 100%)',
              padding: '22px 20px',
              minHeight: '156px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.05)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              className="absolute"
              style={{
                top: '-15px', right: '-15px',
                width: '80px', height: '80px',
                backgroundColor: 'rgba(255,225,53,0.06)',
                borderRadius: '50%',
              }}
            />
            <span style={{ fontSize: '36px', display: 'block', marginBottom: '14px', lineHeight: 1 }}>📊</span>
            <span
              style={{
                fontFamily: "'Pretendard', 'Outfit', sans-serif",
                fontSize: '16px',
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.4px',
                display: 'block',
                marginBottom: '4px',
              }}
            >
              메뉴 라이브러리
            </span>
            <span
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '11px',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.5)',
                display: 'block',
                lineHeight: 1.4,
              }}
            >
              총 <strong style={{ color: '#FFE135', fontWeight: 800 }}>169가지</strong> 프리미엄 메뉴 데이터베이스
            </span>
          </div>
        </div>
      </div>

      {/* ── Recent History Preview (Frosted Row) ── */}
      {recentHistory.length > 0 && (
        <div className="px-[24px] relative z-10">
          <div className="flex items-center justify-between mb-[12px]">
            <p
              style={{
                fontFamily: "'Outfit', 'Inter', sans-serif",
                fontSize: '11px',
                fontWeight: 900,
                color: '#9E978C',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              최근 매칭된 메뉴
            </p>
            <button
              onClick={() => onNavigate('history')}
              style={{
                fontFamily: "'Pretendard', 'Inter', sans-serif",
                fontSize: '12px',
                fontWeight: 700,
                color: '#1A1A1A',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              전체보기 →
            </button>
          </div>
          <div
            className="flex gap-[12px] overflow-x-auto pb-[6px]"
            style={{ scrollbarWidth: 'none' }}
          >
            {recentHistory.map((entry, i) => (
              <div
                key={i}
                className="flex flex-col items-center shrink-0 rounded-[22px] transition-all duration-300 hover:scale-[1.05] hover:-translate-y-0.5"
                style={{
                  background: 'rgba(255, 255, 255, 0.55)',
                  backdropFilter: 'blur(20px)',
                  border: '1.5px solid rgba(255, 255, 255, 0.7)',
                  width: '84px',
                  padding: '16px 10px',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.02)',
                }}
              >
                <span style={{ fontSize: '32px', marginBottom: '8px', display: 'block', lineHeight: 1 }}>
                  {entry.menu.emoji}
                </span>
                <span
                  style={{
                    fontFamily: "'Pretendard', sans-serif",
                    fontSize: '11px',
                    fontWeight: 800,
                    color: '#2A2A2A',
                    textAlign: 'center',
                    lineHeight: 1.3,
                    maxWidth: '100%',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {entry.menu.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
