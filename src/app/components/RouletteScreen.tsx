import { useState, useEffect, useRef } from 'react';
import type { MenuItemData } from '../../data/menuData';
import { menuData } from '../../data/menuData';
import { getRouletteMenu } from '../../utils/recommendLogic';

interface RouletteScreenProps {
  onBack: () => void;
  onResult: (item: MenuItemData) => void;
  excludedIds: number[];
  recentHistoryIds: number[];
  excludeRecent: boolean;
}

export function RouletteScreen({
  onBack,
  onResult,
  excludedIds,
  recentHistoryIds,
  excludeRecent,
}: RouletteScreenProps) {
  const [spinning, setSpinning] = useState(false);
  const [currentMenu, setCurrentMenu] = useState<MenuItemData | null>(null);
  const [winner, setWinner] = useState<MenuItemData | null>(null);

  const timerRef = useRef<number | null>(null);

  const getVisualMenu = () => {
    return menuData[Math.floor(Math.random() * menuData.length)];
  };

  useEffect(() => {
    const effectiveExcluded = excludeRecent
      ? Array.from(new Set([...excludedIds, ...recentHistoryIds]))
      : excludedIds;
    const available = menuData.filter((item) => !effectiveExcluded.includes(item.id));
    const startMenu = available.length > 0 ? available[Math.floor(Math.random() * available.length)] : menuData[0];
    setCurrentMenu(startMenu);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [excludedIds, excludeRecent, recentHistoryIds]);

  const startSpin = () => {
    if (spinning) return;

    const effectiveExcluded = excludeRecent
      ? Array.from(new Set([...excludedIds, ...recentHistoryIds]))
      : excludedIds;
    const target = getRouletteMenu(menuData, effectiveExcluded, recentHistoryIds);
    if (!target) {
      alert('추천 가능한 메뉴가 없습니다. 제외 설정을 확인해주세요!');
      return;
    }

    setSpinning(true);
    setWinner(null);

    let speed = 45;
    const duration = 2500; // 2.5 seconds spin
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;

      if (elapsed >= duration) {
        setCurrentMenu(target);
        setWinner(target);
        setSpinning(false);
      } else {
        setCurrentMenu(getVisualMenu());
        const progress = elapsed / duration;
        speed = 45 + Math.pow(progress, 2.5) * 380; // easeOutExpo-like slow down

        timerRef.current = window.setTimeout(tick, speed);
      }
    };

    timerRef.current = window.setTimeout(tick, speed);
  };

  return (
    <div
      className="min-h-full flex flex-col px-[24px] pt-[24px] pb-[40px] relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FAF8F2 0%, #F4ECE1 50%, #EAE0CE 100%)' }}
    >
      <style>{`
        @keyframes roulette-shake {
          0% { transform: translate(1px, 1px) rotate(0deg); }
          10% { transform: translate(-2px, -1px) rotate(-1deg); }
          20% { transform: translate(-3px, 0px) rotate(1deg); }
          30% { transform: translate(0px, 2px) rotate(0deg); }
          40% { transform: translate(1px, -1px) rotate(1deg); }
          50% { transform: translate(-1px, 2px) rotate(-1deg); }
          60% { transform: translate(-3px, 1px) rotate(0deg); }
          75% { transform: translate(2px, 1px) rotate(-1deg); }
          90% { transform: translate(-1px, -1px) rotate(1deg); }
          100% { transform: translate(1px, -2px) rotate(0deg); }
        }
        
        @keyframes border-glow-pulse {
          0%, 100% {
            border-color: #FFE135;
            box-shadow: 0 0 35px rgba(255, 225, 53, 0.7), inset 0 0 15px rgba(255, 225, 53, 0.3);
          }
          50% {
            border-color: #FF6B35;
            box-shadow: 0 0 45px rgba(255, 107, 53, 0.8), inset 0 0 20px rgba(255, 107, 53, 0.4);
          }
        }

        @keyframes emoji-bounce {
          0% { transform: scale(0.9) rotate(-6deg); }
          100% { transform: scale(1.15) rotate(6deg); }
        }

        .spinning-wheel {
          animation: roulette-shake 0.15s infinite linear;
        }

        .spinning-border {
          animation: border-glow-pulse 0.6s infinite linear;
        }

        .spinning-emoji {
          animation: emoji-bounce 0.08s infinite alternate ease-in-out;
        }

        @keyframes pulse-btn-glow {
          0%, 100% { box-shadow: 0 6px 20px rgba(255, 225, 53, 0.35); }
          50% { box-shadow: 0 6px 30px rgba(255, 225, 53, 0.65); transform: translateY(-1px); }
        }

        .pulse-btn {
          animation: pulse-btn-glow 2s infinite;
        }
      `}</style>

      {/* Decorative Orbs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          top: '-40px',
          left: '-40px',
          width: '240px',
          height: '240px',
          background: 'radial-gradient(circle, rgba(255,225,53,0.15) 0%, transparent 75%)',
          filter: 'blur(30px)',
          zIndex: 0,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          bottom: '80px',
          right: '-60px',
          width: '260px',
          height: '260px',
          background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 75%)',
          filter: 'blur(35px)',
          zIndex: 0,
        }}
      />

      {/* Top Nav */}
      <div className="flex items-center justify-between mb-[32px] relative z-10">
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
          결정 장애 극복 룰렛
        </h2>
        <div style={{ width: '26px' }} />
      </div>

      {/* Main Roulette Wheel UI */}
      <div className="flex-1 flex flex-col items-center justify-center mb-[40px] relative z-10">
        {/* Pointer Arrow */}
        <div
          className="mb-[14px] transition-transform duration-300"
          style={{
            transform: spinning ? 'translateY(8px) scale(1.15)' : 'none',
            fontSize: '40px',
            filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.15))',
          }}
        >
          👇
        </div>

        {/* Circular Wheel Frame */}
        <div
          className={`relative rounded-full flex flex-col items-center justify-center transition-all duration-300 ${
            spinning ? 'spinning-wheel spinning-border' : ''
          }`}
          style={{
            width: '290px',
            height: '290px',
            backgroundColor: '#FFFFFF',
            border: spinning ? '10px solid #FFE135' : '8px solid #1A1A1A',
            boxShadow: spinning
              ? 'none'
              : '0 16px 40px rgba(26, 26, 26, 0.08), inset 0 2px 8px rgba(0,0,0,0.05)',
          }}
        >
          {/* Decorative radial slots */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-[0.06]"
            style={{
              background: 'repeating-conic-gradient(#1A1A1A 0% 4%, transparent 4% 8%)',
            }}
          />

          {/* Glowing Center Ring */}
          <div
            className="absolute rounded-full border border-dashed pointer-events-none opacity-20"
            style={{
              width: '230px',
              height: '230px',
              borderColor: spinning ? '#FFE135' : '#1A1A1A',
            }}
          />

          {/* Current Item Emoji */}
          <span
            className={`transition-transform duration-75 ${spinning ? 'spinning-emoji' : ''}`}
            style={{
              fontSize: '82px',
              marginBottom: '10px',
              display: 'block',
              lineHeight: 1,
              filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.08))',
            }}
          >
            {currentMenu?.emoji || '❓'}
          </span>

          {/* Current Item Name */}
          <span
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '28px',
              fontWeight: 900,
              color: '#1A1A1A',
              textAlign: 'center',
              maxWidth: '85%',
              wordBreak: 'keep-all',
              letterSpacing: '-0.8px',
              lineHeight: 1.25,
            }}
          >
            {currentMenu?.name || '두근두근'}
          </span>

          {/* Category Tag */}
          {currentMenu && !spinning && (
            <span
              className="mt-[12px] px-[12px] py-[4.5px] rounded-full"
              style={{
                backgroundColor: '#FFF7F2',
                border: '1.5px solid #FFD0B3',
                fontSize: '11px',
                fontWeight: 800,
                color: '#FF6B35',
                letterSpacing: '-0.2px',
              }}
            >
              {currentMenu.category}
            </span>
          )}
        </div>

        {/* Status text */}
        <p
          className="mt-[36px] px-[20px]"
          style={{
            fontFamily: "'Pretendard', sans-serif",
            fontSize: '14.5px',
            color: '#6E6761',
            fontWeight: 600,
            textAlign: 'center',
            lineHeight: 1.6,
            letterSpacing: '-0.3px',
          }}
        >
          {spinning
            ? '오늘의 최적 메뉴를 서칭하는 중...'
            : winner
            ? '오늘의 한 끼 추천 완료! 이 조합 어떠세요?'
            : '메뉴 결정을 고민 중이라면, 룰렛을 당겨보세요!'}
        </p>
      </div>

      {/* Button Controls */}
      <div className="w-full relative z-10">
        {winner ? (
          <div className="flex flex-col gap-[10px]">
            <button
              onClick={() => onResult(winner)}
              className="w-full py-[17px] rounded-[22px] cursor-pointer transition-all border-none font-bold text-center active:scale-[0.98] pulse-btn"
              style={{
                backgroundColor: '#FFE135',
                color: '#1A1A1A',
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '16px',
                fontWeight: 900,
              }}
            >
              👍 이 메뉴로 최종 결정!
            </button>
            <button
              onClick={startSpin}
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
              🔄 다시 돌리기
            </button>
          </div>
        ) : (
          <button
            onClick={startSpin}
            disabled={spinning}
            className="w-full py-[17px] rounded-[22px] cursor-pointer transition-all border-none font-bold text-center hover:scale-[1.01] active:scale-[0.98]"
            style={{
              backgroundColor: spinning ? '#DED9CE' : '#1A1A1A',
              color: spinning ? '#8A847C' : '#FFFFFF',
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '16px',
              fontWeight: 900,
              boxShadow: spinning ? 'none' : '0 8px 24px rgba(26, 26, 26, 0.25)',
            }}
          >
            {spinning ? '🎰 탐색하는 중...' : '🎰 룰렛 돌리기!'}
          </button>
        )}
      </div>
    </div>
  );
}
