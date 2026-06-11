import { useState } from 'react';
import type { MenuItemData, Category } from '../../data/menuData';
import { menuData, categoryEmojis } from '../../data/menuData';

interface ExcludeScreenProps {
  onBack: () => void;
  excludedIds: number[];
  onToggleExclude: (id: number) => void;
  excludeRecent: boolean;
  onToggleExcludeRecent: () => void;
  recentCount: number;
}

const isSoup = (item: MenuItemData) => {
  return (
    item.description.includes('국물') ||
    item.description.includes('전골') ||
    item.description.includes('육수') ||
    item.name.endsWith('찌개') ||
    item.name.endsWith('탕') ||
    item.name.endsWith('국밥') ||
    ['라멘', '짬뽕', '똠얌꿍', '울면', '탄탄멘', '꽃게탕'].includes(item.name)
  );
};

export function ExcludeScreen({
  onBack,
  excludedIds,
  onToggleExclude,
  excludeRecent,
  onToggleExcludeRecent,
  recentCount,
}: ExcludeScreenProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('한식');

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

  const spicyItems = menuData.filter((m) => m.spicy);
  const soupItems = menuData.filter(isSoup);

  const isAllSpicyExcluded = spicyItems.every((m) => excludedIds.includes(m.id));
  const isAllSoupExcluded = soupItems.every((m) => excludedIds.includes(m.id));

  const handleToggleSpicyBulk = () => {
    if (isAllSpicyExcluded) {
      spicyItems.forEach((m) => {
        if (excludedIds.includes(m.id)) {
          onToggleExclude(m.id);
        }
      });
    } else {
      spicyItems.forEach((m) => {
        if (!excludedIds.includes(m.id)) {
          onToggleExclude(m.id);
        }
      });
    }
  };

  const handleToggleSoupBulk = () => {
    if (isAllSoupExcluded) {
      soupItems.forEach((m) => {
        if (excludedIds.includes(m.id)) {
          onToggleExclude(m.id);
        }
      });
    } else {
      soupItems.forEach((m) => {
        if (!excludedIds.includes(m.id)) {
          onToggleExclude(m.id);
        }
      });
    }
  };

  const handleClearAll = () => {
    excludedIds.forEach((id) => {
      onToggleExclude(id);
    });
  };

  const filteredMenuData = menuData.filter((m) => m.category === activeCategory);

  return (
    <div
      className="min-h-full flex flex-col px-[24px] pt-[24px] pb-[40px] relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FAF8F2 0%, #F4ECE1 50%, #EAE0CE 100%)' }}
    >
      {/* Decorative Orbs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          top: '-50px',
          right: '-50px',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(255,107,53,0.06) 0%, transparent 75%)',
          filter: 'blur(30px)',
          zIndex: 0,
        }}
      />

      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-[24px] relative z-10">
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
          제외 메뉴 설정
        </h2>
        {excludedIds.length > 0 ? (
          <button
            onClick={handleClearAll}
            className="cursor-pointer border-none bg-transparent text-red-500 hover:text-red-600 transition-colors font-semibold"
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '13.5px',
              padding: 0,
            }}
          >
            전체 해제
          </button>
        ) : (
          <div style={{ width: '50px' }} />
        )}
      </div>

      {/* Exclude Counter frosted block */}
      <div
        className="p-[16px] rounded-[22px] mb-[12px] flex items-center justify-between relative z-10"
        style={{
          backgroundColor: 'rgba(255,255,255,0.45)',
          backdropFilter: 'blur(20px)',
          border: '1.5px solid rgba(255,255,255,0.6)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.01)',
        }}
      >
        <div className="flex items-center gap-[10px]">
          <span style={{ fontSize: '22px', lineHeight: 1 }}>🚫</span>
          <span
            style={{
              fontFamily: "'Pretendard', sans-serif",
              fontSize: '14px',
              fontWeight: 800,
              color: '#1A1A1A',
            }}
          >
            추천 제외 등록된 메뉴
          </span>
        </div>
        <span
          className="transition-transform duration-300"
          style={{
            fontFamily: "'Pretendard', sans-serif",
            fontSize: '14px',
            fontWeight: 900,
            color: '#FF6B35',
            backgroundColor: '#FFF0EB',
            padding: '5px 12px',
            borderRadius: '20px',
            border: '1px solid #FFD0B3',
          }}
        >
          {excludedIds.length}개
        </span>
      </div>

      {/* Exclude Recent Toggle Switch */}
      <button
        onClick={onToggleExcludeRecent}
        className="w-full p-[16px] rounded-[22px] mb-[24px] cursor-pointer transition-all duration-300 active:scale-[0.99] flex items-center justify-between text-left relative z-10"
        style={{
          backgroundColor: excludeRecent ? '#1A1A1A' : 'rgba(255,255,255,0.45)',
          backdropFilter: 'blur(20px)',
          border: excludeRecent ? '1.5px solid #1A1A1A' : '1.5px solid rgba(255,255,255,0.7)',
          boxShadow: excludeRecent ? '0 8px 24px rgba(26,26,26,0.18)' : '0 4px 14px rgba(0,0,0,0.01)',
        }}
      >
        <div className="flex items-center gap-[12px]">
          <span style={{ fontSize: '24px', lineHeight: 1 }}>🔄</span>
          <div>
            <span
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '14.5px',
                fontWeight: 900,
                color: excludeRecent ? '#FFFFFF' : '#1A1A1A',
                display: 'block',
              }}
            >
              최근 추천받은 메뉴 제외
            </span>
            <span
              style={{
                fontFamily: "'Pretendard', sans-serif",
                fontSize: '11px',
                color: excludeRecent ? '#FFE135' : '#8A847C',
                marginTop: '3px',
                display: 'block',
                fontWeight: 500,
              }}
            >
              최근 결정된 {recentCount}개 메뉴 자동 제외하기
            </span>
          </div>
        </div>

        {/* Custom Toggle Switch */}
        <div
          className="rounded-full flex items-center p-[2px] transition-all duration-300"
          style={{
            width: '42px',
            height: '24px',
            backgroundColor: excludeRecent ? '#FFE135' : 'rgba(0,0,0,0.1)',
            justifyContent: excludeRecent ? 'flex-end' : 'flex-start',
          }}
        >
          <div
            className="rounded-full bg-white transition-all duration-300 shadow-md"
            style={{
              width: '20px',
              height: '20px',
            }}
          />
        </div>
      </button>

      {/* Quick Toggles */}
      <div className="mb-[24px] relative z-10">
        <label
          style={{
            fontFamily: "'Pretendard', sans-serif",
            fontSize: '13px',
            fontWeight: 800,
            color: '#8A847C',
            display: 'block',
            marginBottom: '10px',
            letterSpacing: '-0.2px',
          }}
        >
          간편 테마 제외 필터
        </label>
        <div className="grid grid-cols-2 gap-[12px]">
          <button
            onClick={handleToggleSpicyBulk}
            className="p-[16px] rounded-[20px] cursor-pointer transition-all duration-300 border-none flex items-center justify-between text-left hover:scale-[1.01] active:scale-[0.98]"
            style={{
              backgroundColor: isAllSpicyExcluded ? '#1A1A1A' : 'rgba(255,255,255,0.45)',
              backdropFilter: 'blur(20px)',
              border: isAllSpicyExcluded ? '1.5px solid #1A1A1A' : '1.5px solid rgba(255,255,255,0.7)',
              boxShadow: isAllSpicyExcluded ? '0 6px 16px rgba(26,26,26,0.15)' : 'none',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "'Pretendard', sans-serif",
                  fontSize: '13.5px',
                  fontWeight: 800,
                  color: isAllSpicyExcluded ? '#FFFFFF' : '#1A1A1A',
                  display: 'block',
                }}
              >
                매운 맛 전체 제외
              </span>
              <span
                style={{
                  fontFamily: "'Pretendard', sans-serif",
                  fontSize: '11px',
                  color: isAllSpicyExcluded ? '#FFE135' : '#8A847C',
                  marginTop: '3px',
                  display: 'block',
                  fontWeight: 500,
                }}
              >
                떡볶이, 짬뽕 등
              </span>
            </div>
            <span style={{ fontSize: '20px' }}>🌶️</span>
          </button>

          <button
            onClick={handleToggleSoupBulk}
            className="p-[16px] rounded-[20px] cursor-pointer transition-all duration-300 border-none flex items-center justify-between text-left hover:scale-[1.01] active:scale-[0.98]"
            style={{
              backgroundColor: isAllSoupExcluded ? '#1A1A1A' : 'rgba(255,255,255,0.45)',
              backdropFilter: 'blur(20px)',
              border: isAllSoupExcluded ? '1.5px solid #1A1A1A' : '1.5px solid rgba(255,255,255,0.7)',
              boxShadow: isAllSoupExcluded ? '0 6px 16px rgba(26,26,26,0.15)' : 'none',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "'Pretendard', sans-serif",
                  fontSize: '13.5px',
                  fontWeight: 800,
                  color: isAllSoupExcluded ? '#FFFFFF' : '#1A1A1A',
                  display: 'block',
                }}
              >
                국물류 전체 제외
              </span>
              <span
                style={{
                  fontFamily: "'Pretendard', sans-serif",
                  fontSize: '11px',
                  color: isAllSoupExcluded ? '#FFE135' : '#8A847C',
                  marginTop: '3px',
                  display: 'block',
                  fontWeight: 500,
                }}
              >
                찌개, 국밥, 라멘 등
              </span>
            </div>
            <span style={{ fontSize: '20px' }}>🍲</span>
          </button>
        </div>
      </div>

      {/* Category Scroll Tabs */}
      <div
        className="flex gap-[8px] overflow-x-auto pb-[10px] mb-[18px] scrollbar-none relative z-10"
        style={{ scrollbarWidth: 'none' }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-[16px] py-[9px] rounded-[24px] cursor-pointer border-none font-bold text-sm shrink-0 transition-all duration-300 active:scale-95 hover:scale-[1.02]"
              style={{
                backgroundColor: isActive ? '#FFE135' : 'rgba(255,255,255,0.45)',
                backdropFilter: isActive ? 'none' : 'blur(20px)',
                border: isActive ? '1.5px solid #1A1A1A' : '1.5px solid rgba(255,255,255,0.7)',
                color: '#1A1A1A',
                boxShadow: isActive ? '0 4px 12px rgba(255,225,53,0.2)' : 'none',
              }}
            >
              <span style={{ marginRight: '6px' }}>{categoryEmojis[cat]}</span>
              {cat}
            </button>
          );
        })}
      </div>

      {/* Individual Menu List */}
      <div className="flex-1 flex flex-col gap-[10px] overflow-y-auto pr-[2px] scrollbar-none relative z-10">
        {filteredMenuData.map((item) => {
          const isExcluded = excludedIds.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => onToggleExclude(item.id)}
              className="flex items-center justify-between p-[16px] rounded-[22px] cursor-pointer transition-all duration-300 hover:scale-[1.005] active:scale-[0.99]"
              style={{
                backgroundColor: isExcluded ? 'rgba(255,107,53,0.06)' : 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(20px)',
                border: isExcluded ? '1.5px solid #FFAB91' : '1.5px solid rgba(255,255,255,0.6)',
              }}
            >
              <div className="flex items-center gap-[12px] min-w-0">
                <span style={{ fontSize: '30px', display: 'block', lineHeight: 1 }}>{item.emoji}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-[6px]">
                    <span
                      style={{
                        fontFamily: "'Pretendard', sans-serif",
                        fontSize: '15px',
                        fontWeight: 800,
                        color: isExcluded ? '#8A847C' : '#1A1A1A',
                        textDecoration: isExcluded ? 'line-through' : 'none',
                      }}
                    >
                      {item.name}
                    </span>
                    {item.spicy && <span style={{ fontSize: '12.5px' }}>🌶️</span>}
                    {isSoup(item) && <span style={{ fontSize: '12.5px' }}>🍲</span>}
                  </div>
                  <span
                    style={{
                      fontFamily: "'Pretendard', sans-serif",
                      fontSize: '12px',
                      color: '#8A847C',
                      marginTop: '3px',
                      display: 'block',
                      textOverflow: 'ellipsis',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.description}
                  </span>
                </div>
              </div>

              {/* Custom Checkbox / Toggle Icon */}
              <div
                className="rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  width: '24px',
                  height: '24px',
                  border: isExcluded ? '2px solid #FF6B35' : '2px solid #8A847C',
                  backgroundColor: isExcluded ? '#FF6B35' : 'transparent',
                }}
              >
                {isExcluded && <span style={{ color: '#FFFFFF', fontSize: '11px', fontWeight: 900 }}>✕</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
