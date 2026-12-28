import React from 'react';
import { FoodItem, Recipe, TabId } from '../types';
import {
  formatDateVN,
  formatVND,
  getDaysUntilExpiry,
  getExpiryLabel,
} from '../data/sampleData';
import { MatchedRecipe } from '../utils/recipeMatcher';
import { FoodImage } from './FoodImage';
import {
  AlertIcon,
  ClockIcon,
  PlusIcon,
  RecipeIcon,
  ScanIcon,
} from './Icons';

interface HomeDashboardProps {
  inventory: FoodItem[];
  topRecipe: MatchedRecipe | undefined;
  onNavigate: (tab: TabId) => void;
  onOpenAddFood: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  inventory,
  topRecipe,
  onNavigate,
  onOpenAddFood,
  onSelectRecipe,
}) => {
  const attentionItems = inventory
    .filter((item) => getDaysUntilExpiry(item.expiryDate) <= 2)
    .sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate));

  const totalValue = inventory.reduce((sum, item) => sum + (item.priceVND || 0), 0);

  return (
    <div className="space-y-5">
      {/* Welcome & Summary */}
      <section
        aria-labelledby="welcome-heading"
        className="rounded-2xl bg-[#166534] text-white p-5 shadow-sm"
      >
        <p className="text-xs font-medium text-[#BBF7D0] tracking-wide">
          Trợ lý quản lý thực phẩm cá nhân
        </p>
        <h1 id="welcome-heading" className="text-xl font-bold mt-1 leading-snug">
          Chào mừng đến với AI Food Saver!
        </h1>
        <p className="text-sm text-[#DCFCE7] mt-1.5 leading-relaxed">
          Theo dõi hạn dùng trong tủ lạnh, giảm lãng phí và nấu ngon từ nguyên liệu sẵn có.
        </p>

        <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-white/15">
          <div>
            <p className="text-xs text-[#BBF7D0]">Trong tủ lạnh</p>
            <p className="text-lg font-bold mt-0.5">{inventory.length} món</p>
          </div>
          <div>
            <p className="text-xs text-[#BBF7D0]">Cần chú ý</p>
            <p className="text-lg font-bold mt-0.5">{attentionItems.length} món</p>
          </div>
          <div>
            <p className="text-xs text-[#BBF7D0]">Giá trị mẫu</p>
            <p className="text-base font-bold mt-0.5 truncate">{formatVND(totalValue)}</p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section aria-label="Thao tác nhanh" className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={onOpenAddFood}
          className="min-h-[48px] flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white border border-[#E2DFD3] px-2 py-3 text-xs font-semibold text-[#1A241E] hover:bg-[#F3F8F4] active:scale-[0.98] transition"
        >
          <span className="w-8 h-8 rounded-lg bg-[#E5F3EA] text-[#166534] flex items-center justify-center">
            <PlusIcon className="w-4 h-4" />
          </span>
          <span>Thêm thực phẩm</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('scan')}
          className="min-h-[48px] flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white border border-[#E2DFD3] px-2 py-3 text-xs font-semibold text-[#1A241E] hover:bg-[#F3F8F4] active:scale-[0.98] transition"
        >
          <span className="w-8 h-8 rounded-lg bg-[#E5F3EA] text-[#166534] flex items-center justify-center">
            <ScanIcon className="w-4 h-4" />
          </span>
          <span>Quét thực phẩm</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('recipes')}
          className="min-h-[48px] flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white border border-[#E2DFD3] px-2 py-3 text-xs font-semibold text-[#1A241E] hover:bg-[#F3F8F4] active:scale-[0.98] transition"
        >
          <span className="w-8 h-8 rounded-lg bg-[#E5F3EA] text-[#166534] flex items-center justify-center">
            <RecipeIcon className="w-4 h-4" />
          </span>
          <span>Tìm công thức</span>
        </button>
      </section>

      {/* Items Needing Attention Soon */}
      <section aria-labelledby="attention-heading" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 id="attention-heading" className="text-base font-bold text-[#1A241E]">
            Thực phẩm cần chú ý sớm
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('reminders')}
            className="min-h-[44px] px-2 text-xs font-semibold text-[#166534] hover:underline"
          >
            Xem nhắc nhở
          </button>
        </div>

        {attentionItems.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#E2DFD3] p-4 text-sm text-[#4D5D53]">
            Tất cả thực phẩm hiện tại đều còn hạn dài hơn 2 ngày. Bạn có thể kiểm tra thêm trong Kho đồ.
          </div>
        ) : (
          <div className="space-y-2">
            {attentionItems.slice(0, 4).map((item) => {
              const daysLeft = getDaysUntilExpiry(item.expiryDate);
              const badge = getExpiryLabel(daysLeft);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate('reminders')}
                  className="w-full min-h-[64px] flex items-center gap-3 rounded-2xl bg-white border border-[#E2DFD3] p-3 text-left hover:border-[#166534]/40 transition"
                >
                  <FoodImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1A241E] truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#4D5D53] mt-0.5">
                      {item.quantity} {item.unit} • Hạn nhập: {formatDateVN(item.expiryDate)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 ${
                      badge.tone === 'urgent'
                        ? 'bg-[#FEE2E2] text-[#991B1B]'
                        : 'bg-[#FEF3C7] text-[#92400E]'
                    }`}
                  >
                    <AlertIcon className="w-3.5 h-3.5" />
                    {badge.text}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Daily Recipe Recommendation */}
      <section aria-labelledby="daily-recipe-heading" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 id="daily-recipe-heading" className="text-base font-bold text-[#1A241E]">
            Gợi ý món ngon hôm nay
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('recipes')}
            className="min-h-[44px] px-2 text-xs font-semibold text-[#166534] hover:underline"
          >
            Tất cả công thức
          </button>
        </div>

        {topRecipe ? (
          <div className="rounded-2xl bg-white border border-[#E2DFD3] overflow-hidden shadow-sm">
            <div className="relative h-40 w-full">
              <FoodImage
                src={topRecipe.recipe.imageUrl}
                alt={topRecipe.recipe.title}
                className="w-full h-40"
                priority
              />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[#4D5D53]">
                <span className="inline-flex items-center gap-1 font-medium text-[#166534]">
                  Đủ {topRecipe.matchedIngredients.length}/{topRecipe.recipe.ingredients.length} nguyên liệu
                </span>
                <span className="inline-flex items-center gap-1">
                  <ClockIcon className="w-3.5 h-3.5" />
                  {topRecipe.recipe.cookTimeMinutes} phút
                </span>
              </div>

              <h3 className="text-base font-bold text-[#1A241E] mt-1.5">
                {topRecipe.recipe.title}
              </h3>
              <p className="text-xs text-[#4D5D53] mt-1 leading-relaxed">
                {topRecipe.recipe.description}
              </p>

              <button
                type="button"
                onClick={() => onSelectRecipe(topRecipe.recipe)}
                className="mt-3 w-full min-h-[44px] rounded-xl bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] active:scale-[0.99] transition"
              >
                Xem cách nấu chi tiết
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-[#E2DFD3] p-4 text-sm text-[#4D5D53]">
            Hãy thêm thực phẩm vào kho đồ để nhận gợi ý món ăn phù hợp mỗi ngày.
          </div>
        )}
      </section>
    </div>
  );
};
