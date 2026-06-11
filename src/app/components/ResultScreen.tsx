import { useState } from 'react';
import type { MenuItemData } from '../../data/menuData';
import { categoryEmojis } from '../../data/menuData';
import type { ResultSource } from '../App';
import type { SituationFilters } from '../../utils/recommendLogic';

interface ResultScreenProps {
  results: MenuItemData[];
  source: ResultSource;
  filters: SituationFilters;
  onBack: () => void;
  onAgain: () => void;
  onHome: () => void;
}

export function ResultScreen({
  results,
  source,
  onBack,
  onAgain,
  onHome,
}: ResultScreenProps) {
  const [decidedMenu, setDecidedMenu] = useState<MenuItemData | null>(null);

  // Generate confetti properties
  const [confetti] = useState(() =>
    Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2.5,
      color: ['#FFE135', '#FF6B35', '#4CAF50', '#2196F3', '#E91E63', '#9C27B0'][
        Math.floor(Math.random() * 6)
      ],
      size: Math.random() * 10 + 6,
      rotation: Math.random() * 360,
      duration: Math.random() * 1.5 + 2.5,
    }))
  );

  const handleDecide = (menu: MenuItemData) => {
    setDecidedMenu(menu);
  };

  return (
    <div
      className="min-h-full flex flex-col px-[24px] pt-[24px] pb-[40px] relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FAF8F2 0%, #F4ECE1 50%, #EAE0CE 100%)' }}
    >
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .fade-in-up-card {
          opacity: 0;
          animation: fadeInUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .anim-delay-0 { animation-delay: 0.05s; }
        .anim-delay-1 { animation-delay: 0.15s; }
        .anim-delay-2 { animation-delay: 0.25s; }

        @keyframes confetti-fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
        
        .animate-confetti-fall {
          animation: confetti-fall 3.2s linear infinite;
        }
        
        @keyframes popIn {
          0% { transform: scale(0.92); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .pop-in-modal {
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

      {/* Ambient BG Glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          top: '30%',
          left: '-60px',
          width: '280px',
          height: '280px',
          background: 'radial-gradient(circle, rgba(255,225,53,0.14) 0%, transparent 75%)',
          filter: 'blur(35px)',
          zIndex: 0,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          bottom: '10%',
          right: '-40px',
          width: '240px',
          height: '240px',
          background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 75%)',
          filter: 'blur(30px)',
          zIndex: 0,
        }}
      />

      {/* Top Nav */}
      <div className="flex items-center justify-between mb-[28px] relative z-10">
        <button
          onClick={onBack}
          className="flex items-center justify-center cursor-pointer border-none bg-transparent transition-transform duration-200 active:scale-75"
          style={{ padding: 0 }}
        >
          <span style={{ fontSize: '26px', color: '#1A1A1A', fontWeight: 600 }}>←</span>
        </button>
        <h2
          style={{
            fontFamily: "'Outfit', 'Pretendard', sans-serif",
            fontSize: '19px',
            fontWeight: 900,
            color: '#1A1A1A',
            margin: 0,
            letterSpacing: '-0.5px',
          }}
        >
          {source === 'roulette' ? '🎰 룰렛 추천 결과' : '🎯 맞춤 추천 결과'}
        </h2>
        <button
          onClick={onHome}
          className="cursor-pointer border-none bg-transparent hover:text-black transition-colors duration-200"
          style={{
            fontFamily: "'Pretendard', sans-serif",
            fontSize: '14px',
            fontWeight: 800,
            color: '#8A847C',
            padding: 0,
          }}
        >
          홈으로
        </button>
      </div>

      {/* Main Results Content */}
      <div className="flex-1 flex flex-col gap-[20px] overflow-y-auto pb-[20px] relative z-10 scrollbar-none">
        {results.length > 0 ? (
          source === 'roulette' ? (
            /* Roulette Result: 1 Large Card */
            <div className="flex-1 flex flex-col justify-center items-center py-[10px]">
              <div
                className="w-full rounded-[28px] p-[28px] flex flex-col items-center text-center bg-white fade-in-up-card anim-delay-0"
                style={{
                  border: '1.5px solid rgba(255, 255, 255, 0.7)',
                  boxShadow: '0 16px 40px rgba(26,26,26,0.06)',
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,252,245,0.85) 100%)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <div
                  className="rounded-full flex items-center justify-center mb-[20px] transition-transform duration-500 hover:scale-105"
                  style={{
                    width: '130px',
                    height: '130px',
                    backgroundColor: '#FFFDEB',
                    border: '2px dashed #FFD000',
                    boxShadow: '0 8px 20px rgba(255,225,53,0.15)',
                  }}
                >
                  <span style={{ fontSize: '76px', display: 'block', lineHeight: 1 }}>
                    {results[0].emoji}
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: "'Pretendard', sans-serif",
                    fontSize: '12px',
                    fontWeight: 900,
                    color: '#FF6B35',
                    backgroundColor: '#FFF0EB',
                    padding: '5px 14px',
                    borderRadius: '20px',
                    marginBottom: '14px',
                    letterSpacing: '0.2px',
                    border: '1px solid #FFD0B3',
                  }}
                >
                  {results[0].category}
                </span>

                <h3
                  style={{
                    fontFamily: "'Pretendard', sans-serif",
                    fontSize: '32px',
                    fontWeight: 900,
                    color: '#1A1A1A',
                    margin: '0 0 12px 0',
                    letterSpacing: '-1px',
                  }}
                >
                  {results[0].name}
                </h3>

                <p
                  style={{
                    fontFamily: "'Pretendard', sans-serif",
                    fontSize: '14.5px',
                    color: '#6E6761',
                    lineHeight: 1.6,
                    margin: '0 0 24px 0',
                    maxWidth: '92%',
                  }}
                >
                  {results[0].description}
                </p>

                {/* Info Pills */}
                <div className="flex flex-wrap justify-center gap-[6px] mb-[28px]">
                  <span
                    className="px-[12px] py-[6px] rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid rgba(237,233,221,0.8)',
                      color: '#1A1A1A',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.01)',
                    }}
                  >
                    가격: {results[0].priceLevel}
                  </span>
                  {results[0].spicy && (
                    <span
                      className="px-[12px] py-[6px] rounded-full text-xs font-bold"
                      style={{ backgroundColor: '#FFF0EB', border: '1.5px solid #FFCDD2', color: '#D32F2F' }}
                    >
                      매콤 🌶️
                    </span>
                  )}
                  {results[0].healthy && (
                    <span
                      className="px-[12px] py-[6px] rounded-full text-xs font-bold"
                      style={{ backgroundColor: '#E8F5E9', border: '1.5px solid #C8E6C9', color: '#388E3C' }}
                    >
                      건강식 💪
                    </span>
                  )}
                </div>

                {/* Reason Banner with Neumorphism Inset effect */}
                <div
                  className="w-full p-[18px] rounded-[22px] text-left"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(237,233,221,0.8)',
                    boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.02)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Outfit', 'Pretendard', sans-serif",
                      fontSize: '12px',
                      fontWeight: 900,
                      color: '#FF6B35',
                      display: 'block',
                      marginBottom: '6px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.8px',
                    }}
                  >
                    💡 추천 사유
                  </span>
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '13.5px',
                      color: '#2A2A2A',
                      lineHeight: 1.6,
                      fontWeight: 600,
                    }}
                  >
                    {results[0].reason}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Situation Result: up to 3 Cards with staggered fadeInUp animations */
            <div className="flex flex-col gap-[16px]">
              <p
                style={{
                  fontFamily: "'Pretendard', sans-serif",
                  fontSize: '14.5px',
                  color: '#6E6761',
                  fontWeight: 600,
                  margin: '0 0 4px 0',
                  letterSpacing: '-0.3px',
                }}
              >
                오늘 먹기 딱 좋은 3가지 추천 메뉴예요!
              </p>
              {results.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => handleDecide(item)}
                  className={`w-full rounded-[24px] p-[22px] bg-white cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:-translate-y-0.5 active:scale-[0.98] flex flex-col text-left fade-in-up-card anim-delay-${idx}`}
                  style={{
                    border: '1.5px solid rgba(255,255,255,0.7)',
                    boxShadow: '0 8px 24px rgba(26,26,26,0.03)',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(252,251,247,0.85) 100%)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  <div className="flex gap-[16px] items-start mb-[16px]">
                    <div
                      className="rounded-[20px] flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105"
                      style={{
                        width: '74px',
                        height: '74px',
                        backgroundColor: '#FFFDEB',
                        border: '1.5px solid rgba(237,233,221,0.8)',
                        boxShadow: '0 4px 12px rgba(255,225,53,0.1)',
                      }}
                    >
                      <span style={{ fontSize: '44px', display: 'block', lineHeight: 1 }}>
                        {item.emoji}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-[6px] mb-[4px] flex-wrap">
                        <h3
                          style={{
                            fontFamily: "'Pretendard', sans-serif",
                            fontSize: '20px',
                            fontWeight: 900,
                            color: '#1A1A1A',
                            margin: 0,
                            letterSpacing: '-0.4px',
                          }}
                        >
                          {item.name}
                        </h3>
                        <span
                          className="px-[8px] py-[2.5px] rounded-full text-[10px] font-bold"
                          style={{
                            backgroundColor: '#F3F2EE',
                            color: '#7E7B76',
                            border: '1px solid rgba(237,233,221,0.8)',
                          }}
                        >
                          {categoryEmojis[item.category]} {item.category}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: "'Pretendard', sans-serif",
                          fontSize: '12.5px',
                          color: '#6E6761',
                          display: 'block',
                          lineHeight: 1.4,
                          textOverflow: 'ellipsis',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.description}
                      </span>
                    </div>
                  </div>

                  {/* Recommendation Details */}
                  <div
                    className="p-[14px] rounded-[18px] mb-[16px]"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid rgba(237,233,221,0.6)',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.01)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Pretendard', sans-serif",
                        fontSize: '13.5px',
                        color: '#2A2A2A',
                        lineHeight: 1.5,
                        fontWeight: 600,
                        display: 'block',
                      }}
                    >
                      💡 {item.reason}
                    </span>
                  </div>

                  {/* Footer Tags */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-[6px]">
                      <span
                        className="px-[11px] py-[5px] rounded-full text-[10px] font-bold"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(237,233,221,0.8)',
                          color: '#1A1A1A',
                        }}
                      >
                        가격: {item.priceLevel}
                      </span>
                      <span
                        className="px-[11px] py-[5px] rounded-full text-[10px] font-bold"
                        style={{
                          backgroundColor: '#FFFDEB',
                          border: '1px solid #FFE135',
                          color: '#A07203',
                        }}
                      >
                        🙌 {item.situations.join(', ')}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Pretendard', sans-serif",
                        fontSize: '13.5px',
                        fontWeight: 800,
                        color: '#FF6B35',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px',
                      }}
                    >
                      선택하기 →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          /* Empty Candidate list fallback */
          <div className="flex-1 flex flex-col items-center justify-center text-center pb-[80px]">
            <span style={{ fontSize: '64px', marginBottom: '16px' }}>🍽️</span>
            <h3
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '19px',
                fontWeight: 900,
                color: '#1A1A1A',
                marginBottom: '6px',
              }}
            >
              조건에 맞는 메뉴가 없어요
            </h3>
            <p
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '13.5px',
                color: '#8A847C',
                lineHeight: 1.5,
                margin: '0 0 20px 0',
                maxWidth: '82%',
              }}
            >
              제외 메뉴 설정을 확인하거나 조금 더 유연한 조건 필터를 켜보세요!
            </p>
          </div>
        )}
      </div>

      {/* Decision Celebration Modal with Confetti */}
      {decidedMenu && (
        <div
          className="fixed inset-0 flex items-center justify-center p-[20px] bg-black/55 overflow-hidden"
          style={{ zIndex: 100, backdropFilter: 'blur(4px)' }}
        >
          {/* Confetti Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {confetti.map((c) => (
              <div
                key={c.id}
                className="absolute rounded-sm animate-confetti-fall"
                style={{
                  left: `${c.left}%`,
                  top: '-20px',
                  width: `${c.size}px`,
                  height: `${c.size}px`,
                  backgroundColor: c.color,
                  transform: `rotate(${c.rotation}deg)`,
                  animationDelay: `${c.delay}s`,
                  animationDuration: `${c.duration}s`,
                }}
              />
            ))}
          </div>

          <div
            className="w-full max-w-[340px] rounded-[32px] p-[30px] bg-white flex flex-col items-center text-center shadow-2xl relative z-10 pop-in-modal"
            style={{
              border: '1.5px solid rgba(255,255,255,0.8)',
            }}
          >
            <span style={{ fontSize: '76px', marginBottom: '14px', display: 'block', lineHeight: 1 }}>🎉</span>
            <h3
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '23px',
                fontWeight: 900,
                color: '#1A1A1A',
                margin: '0 0 8px 0',
                letterSpacing: '-0.5px',
              }}
            >
              오늘 한 끼 결정 완료!
            </h3>
            <p
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '14.5px',
                color: '#6E6761',
                lineHeight: 1.6,
                margin: '0 0 24px 0',
              }}
            >
              오늘 결정된 식사 메뉴는<br />
              <strong style={{ color: '#1A1A1A', fontWeight: 900, fontSize: '17.5px', display: 'inline-block', marginTop: '6px' }}>
                {decidedMenu.emoji} {decidedMenu.name}
              </strong>
              <br />맛있게 즐기고 오세요!
            </p>
            <button
              onClick={onHome}
              className="w-full py-[16px] rounded-[22px] cursor-pointer border-none font-bold text-center active:scale-[0.98]"
              style={{
                backgroundColor: '#FFE135',
                color: '#1A1A1A',
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '15.5px',
                fontWeight: 900,
                boxShadow: '0 6px 22px rgba(255, 225, 53, 0.45)',
              }}
            >
              🏠 홈으로 돌아가기
            </button>
          </div>
        </div>
      )}

      {/* Button Controls */}
      {!decidedMenu && (
        <div className="flex flex-col gap-[10px] relative z-10">
          {source === 'roulette' && results.length > 0 && (
            <button
              onClick={() => handleDecide(results[0])}
              className="w-full py-[17px] rounded-[22px] cursor-pointer transition-all border-none font-bold text-center hover:scale-[1.01] active:scale-[0.98]"
              style={{
                backgroundColor: '#FFE135',
                color: '#1A1A1A',
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '16px',
                fontWeight: 900,
                boxShadow: '0 8px 24px rgba(255, 225, 53, 0.25)',
              }}
            >
              👍 이 메뉴로 최종 결정!
            </button>
          )}

          <button
            onClick={onAgain}
            className="w-full py-[16px] rounded-[22px] cursor-pointer transition-all text-center hover:bg-white/40"
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              border: '1.5px solid #1A1A1A',
              color: '#1A1A1A',
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '15px',
              fontWeight: 800,
            }}
          >
            {source === 'roulette' ? '🔄 다시 돌리기' : '🔄 다른 메뉴 추천받기'}
          </button>
        </div>
      )}
    </div>
  );
}
