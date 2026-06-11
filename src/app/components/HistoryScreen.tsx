import type { HistoryEntry } from '../App';
import { timeAgo } from '../../utils/recommendLogic';

interface HistoryScreenProps {
  onBack: () => void;
  history: HistoryEntry[];
  onClearHistory: () => void;
}

export function HistoryScreen({
  onBack,
  history,
  onClearHistory,
}: HistoryScreenProps) {
  const handleClear = () => {
    if (window.confirm('추천 기록을 모두 삭제하시겠습니까?')) {
      onClearHistory();
    }
  };

  return (
    <div
      className="min-h-full flex flex-col px-[24px] pt-[24px] pb-[40px] relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FAF8F2 0%, #F4ECE1 50%, #EAE0CE 100%)' }}
    >
      {/* Decorative Orb */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          bottom: '-50px',
          left: '-50px',
          width: '220px',
          height: '220px',
          background: 'radial-gradient(circle, rgba(255,225,53,0.12) 0%, transparent 75%)',
          filter: 'blur(30px)',
          zIndex: 0,
        }}
      />

      {/* Top Navigation */}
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
          최근 추천 기록
        </h2>
        {history.length > 0 ? (
          <button
            onClick={handleClear}
            className="cursor-pointer border-none bg-transparent text-red-500 hover:text-red-600 transition-colors font-semibold"
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              padding: 0,
            }}
          >
            기록 삭제
          </button>
        ) : (
          <div style={{ width: '50px' }} />
        )}
      </div>

      {/* Main List */}
      {history.length > 0 ? (
        <div className="flex-1 flex flex-col gap-[12px] overflow-y-auto pr-[2px] scrollbar-none relative z-10">
          {history.map((entry, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-[16px] rounded-[22px] bg-white/45 transition-transform active:scale-[0.99] hover:scale-[1.005]"
              style={{
                backdropFilter: 'blur(20px)',
                border: '1.5px solid rgba(255, 255, 255, 0.6)',
                boxShadow: '0 4px 14px rgba(0,0,0,0.01)',
              }}
            >
              <div className="flex items-center gap-[12px] min-w-0">
                <span style={{ fontSize: '34px', display: 'block', lineHeight: 1 }}>{entry.menu.emoji}</span>
                <div className="min-w-0">
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '15.5px',
                      fontWeight: 800,
                      color: '#1A1A1A',
                      display: 'block',
                      letterSpacing: '-0.2px',
                    }}
                  >
                    {entry.menu.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '12px',
                      color: '#8A847C',
                      marginTop: '3px',
                      display: 'block',
                    }}
                  >
                    {entry.menu.category} • {entry.menu.priceLevel}
                  </span>
                </div>
              </div>

              <span
                style={{
                  fontFamily: "'Pretendard', sans-serif",
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#8A847C',
                  flexShrink: 0,
                  marginLeft: '8px',
                }}
              >
                {timeAgo(entry.timestamp)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center pb-[80px] relative z-10">
          <span style={{ fontSize: '64px', marginBottom: '16px', display: 'block', lineHeight: 1 }}>📝</span>
          <h3
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '19px',
              fontWeight: 900,
              color: '#1A1A1A',
              marginBottom: '6px',
            }}
          >
            추천 기록이 비어 있어요
          </h3>
          <p
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              color: '#8A847C',
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            메뉴픽 맞춤 추천이나 룰렛 기능을 사용해 보세요!
          </p>
        </div>
      )}
    </div>
  );
}
