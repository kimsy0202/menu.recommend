import type { Situation, Category, PriceLevel } from '../../data/menuData';
import { categoryEmojis } from '../../data/menuData';
import type { SituationFilters } from '../../utils/recommendLogic';

interface SituationScreenProps {
  onBack: () => void;
  filters: SituationFilters;
  onFiltersChange: (filters: SituationFilters) => void;
  onRecommend: () => void;
  excludedIds: number[];
}

const situations: { value: Situation; emoji: string }[] = [
  { value: '혼밥', emoji: '🧑‍💻' },
  { value: '친구랑', emoji: '👥' },
  { value: '단체', emoji: '🎉' },
  { value: '야식', emoji: '🌙' },
];

const priceLevels: { value: PriceLevel; label: string }[] = [
  { value: '저렴', label: '가벼운 한 끼 (저렴)' },
  { value: '보통', label: '평범하고 적당한 가격' },
  { value: '비쌈', label: '플렉스하고 싶은 날 (비쌈)' },
];

const categories: Category[] = [
  '한식',
  '중식',
  '일식',
  '양식',
  '분식',
  '아시안',
  '멕시칸',
  '패스트푸드',
  '카페/디저트',
  '야식/안주',
  '해산물',
  '샐러드/건강식',
];

export function SituationScreen({
  onBack,
  filters,
  onFiltersChange,
  onRecommend,
}: SituationScreenProps) {
  const updateFilter = <K extends keyof SituationFilters>(key: K, value: SituationFilters[K]) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div
      className="min-h-full flex flex-col px-[24px] pt-[24px] pb-[120px] relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FAF8F2 0%, #F4ECE1 50%, #EAE0CE 100%)' }}
    >
      {/* Decorative Blur BG Orbs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          top: '-60px',
          right: '-60px',
          width: '240px',
          height: '240px',
          background: 'radial-gradient(circle, rgba(255,225,53,0.18) 0%, transparent 75%)',
          filter: 'blur(30px)',
          zIndex: 0,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          bottom: '150px',
          left: '-80px',
          width: '260px',
          height: '260px',
          background: 'radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 75%)',
          filter: 'blur(35px)',
          zIndex: 0,
        }}
      />

      {/* Top Navigation */}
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
          상황 맞춤 추천 필터
        </h2>
        <div style={{ width: '26px' }} /> {/* Spacer to align title center */}
      </div>

      {/* Filter Options */}
      <div className="flex-1 flex flex-col gap-[32px] relative z-10">
        
        {/* 1. Situation */}
        <div>
          <label
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              fontWeight: 800,
              color: '#8A847C',
              display: 'block',
              marginBottom: '12px',
              letterSpacing: '-0.2px',
            }}
          >
            누구와 함께 드시나요?
          </label>
          <div className="grid grid-cols-4 gap-[10px]">
            {situations.map((sit) => {
              const isSelected = filters.situation === sit.value;
              return (
                <button
                  key={sit.value}
                  onClick={() => updateFilter('situation', isSelected ? null : sit.value)}
                  className="flex flex-col items-center justify-center p-[14px] rounded-[22px] cursor-pointer transition-all duration-300 border-none hover:-translate-y-0.5 active:scale-95"
                  style={{
                    backgroundColor: isSelected ? '#FFE135' : 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: isSelected ? 'none' : 'blur(20px)',
                    border: isSelected ? '2px solid #1A1A1A' : '1.5px solid rgba(255, 255, 255, 0.7)',
                    boxShadow: isSelected
                      ? '0 8px 20px rgba(255, 225, 53, 0.35)'
                      : '0 4px 12px rgba(0,0,0,0.01)',
                  }}
                >
                  <span style={{ fontSize: '24px', marginBottom: '6px', display: 'block', lineHeight: 1 }}>
                    {sit.emoji}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '12.5px',
                      fontWeight: 800,
                      color: '#1A1A1A',
                    }}
                  >
                    {sit.value}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Price Level */}
        <div>
          <label
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              fontWeight: 800,
              color: '#8A847C',
              display: 'block',
              marginBottom: '12px',
              letterSpacing: '-0.2px',
            }}
          >
            예산은 어느 정도로 생각하시나요?
          </label>
          <div className="flex flex-col gap-[10px]">
            {priceLevels.map((p) => {
              const isSelected = filters.priceLevel === p.value;
              return (
                <button
                  key={p.value}
                  onClick={() => updateFilter('priceLevel', isSelected ? null : p.value)}
                  className="w-full text-left px-[18px] py-[15px] rounded-[18px] cursor-pointer transition-all duration-300 border-none flex items-center justify-between hover:translate-x-0.5 active:scale-[0.99]"
                  style={{
                    backgroundColor: isSelected ? '#FFE135' : 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: isSelected ? 'none' : 'blur(20px)',
                    border: isSelected ? '2px solid #1A1A1A' : '1.5px solid rgba(255, 255, 255, 0.7)',
                    boxShadow: isSelected
                      ? '0 6px 18px rgba(255, 225, 53, 0.25)'
                      : '0 4px 10px rgba(0,0,0,0.01)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '14px',
                      fontWeight: 800,
                      color: '#1A1A1A',
                    }}
                  >
                    {p.label}
                  </span>
                  <span style={{ fontSize: '15px', fontWeight: 900 }}>
                    {p.value === '저렴' ? '💰' : p.value === '보통' ? '💰💰' : '💰💰💰'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Category */}
        <div>
          <label
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              fontWeight: 800,
              color: '#8A847C',
              display: 'block',
              marginBottom: '12px',
              letterSpacing: '-0.2px',
            }}
          >
            특별히 당기는 장르가 있나요?
          </label>
          <div className="flex flex-wrap gap-[9px]">
            {categories.map((cat) => {
              const isSelected = filters.category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => updateFilter('category', isSelected ? null : cat)}
                  className="flex items-center gap-[6px] px-[16px] py-[11px] rounded-[30px] cursor-pointer transition-all duration-300 border-none hover:-translate-y-0.5 active:scale-95"
                  style={{
                    backgroundColor: isSelected ? '#1A1A1A' : 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: isSelected ? 'none' : 'blur(20px)',
                    border: isSelected ? '1.5px solid #1A1A1A' : '1.5px solid rgba(255, 255, 255, 0.7)',
                    boxShadow: isSelected
                      ? '0 6px 16px rgba(26,26,26,0.3)'
                      : '0 3px 8px rgba(0,0,0,0.01)',
                  }}
                >
                  <span style={{ fontSize: '15px', lineHeight: 1 }}>{categoryEmojis[cat]}</span>
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '13px',
                      fontWeight: 800,
                      color: isSelected ? '#FFFFFF' : '#1A1A1A',
                    }}
                  >
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Spicy Tolerance */}
        <div>
          <label
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              fontWeight: 800,
              color: '#8A847C',
              display: 'block',
              marginBottom: '12px',
              letterSpacing: '-0.2px',
            }}
          >
            매운맛 선호도는 어떻게 되시나요?
          </label>
          <div className="grid grid-cols-3 gap-[10px]">
            {[
              { value: null, label: '모두 좋아' },
              { value: true, label: '매운맛 추천' },
              { value: false, label: '순한맛 추천' },
            ].map((opt, i) => {
              const isSelected = filters.spicy === opt.value;
              return (
                <button
                  key={i}
                  onClick={() => updateFilter('spicy', opt.value)}
                  className="py-[14px] px-[10px] rounded-[18px] cursor-pointer transition-all duration-300 border-none text-center active:scale-95"
                  style={{
                    backgroundColor: isSelected ? '#FFE135' : 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: isSelected ? 'none' : 'blur(20px)',
                    border: isSelected ? '2px solid #1A1A1A' : '1.5px solid rgba(255, 255, 255, 0.7)',
                    boxShadow: isSelected ? '0 6px 16px rgba(255, 225, 53, 0.2)' : 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '13px',
                      fontWeight: 800,
                      color: '#1A1A1A',
                    }}
                  >
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Healthiness */}
        <div>
          <label
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              fontWeight: 800,
              color: '#8A847C',
              display: 'block',
              marginBottom: '12px',
              letterSpacing: '-0.2px',
            }}
          >
            식단 관리나 웰빙이 필요한가요? 💪
          </label>
          <div className="grid grid-cols-2 gap-[10px]">
            {[
              { value: null, label: '아무거나 잘 먹어요' },
              { value: true, label: '💪 웰빙/건강식 선호' },
            ].map((opt, i) => {
              const isSelected = filters.healthy === opt.value;
              return (
                <button
                  key={i}
                  onClick={() => updateFilter('healthy', opt.value)}
                  className="py-[14px] rounded-[18px] cursor-pointer transition-all duration-300 border-none text-center active:scale-95"
                  style={{
                    backgroundColor: isSelected ? '#FFE135' : 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: isSelected ? 'none' : 'blur(20px)',
                    border: isSelected ? '2px solid #1A1A1A' : '1.5px solid rgba(255, 255, 255, 0.7)',
                    boxShadow: isSelected ? '0 6px 16px rgba(255, 225, 53, 0.2)' : 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '13px',
                      fontWeight: 800,
                      color: '#1A1A1A',
                    }}
                  >
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Bottom Button */}
      <div
        className="fixed bottom-0 left-0 right-0 p-[24px] bg-gradient-to-t from-[#EAE0CE] via-[#F4ECE1] to-transparent"
        style={{ zIndex: 10 }}
      >
        <button
          onClick={onRecommend}
          className="w-full py-[17px] rounded-[22px] cursor-pointer transition-all duration-300 border-none font-bold text-center hover:scale-[1.01] hover:shadow-[0_12px_28px_rgba(26,26,26,0.35)] active:scale-[0.98]"
          style={{
            backgroundColor: '#1A1A1A',
            color: '#FFFFFF',
            fontFamily: "'Pretendard', sans-serif",
            fontSize: '16.5px',
            fontWeight: 900,
            boxShadow: '0 8px 24px rgba(26,26,26,0.25)',
          }}
        >
          🍽️ 맞춤 메뉴 추천받기
        </button>
      </div>
    </div>
  );
}
