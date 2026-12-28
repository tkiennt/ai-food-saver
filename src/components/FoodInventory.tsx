import React, { useMemo, useState } from 'react';
import { FoodCategory, FoodItem } from '../types';
import {
  FOOD_CATEGORIES,
  formatDateVN,
  formatVND,
  getDaysUntilExpiry,
  getExpiryLabel,
} from '../data/sampleData';
import { FoodImage } from './FoodImage';
import { EditIcon, PlusIcon, SearchIcon, StarIcon, TrashIcon } from './Icons';

interface FoodInventoryProps {
  inventory: FoodItem[];
  onAddFood: () => void;
  onEditFood: (item: FoodItem) => void;
  onDeleteFood: (id: string) => void;
  onTogglePriority: (id: string) => void;
  onAdjustQuantity: (id: string, delta: number) => void;
}

export const FoodInventory: React.FC<FoodInventoryProps> = ({
  inventory,
  onAddFood,
  onEditFood,
  onDeleteFood,
  onTogglePriority,
  onAdjustQuantity,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Tất cả' | FoodCategory>('Tất cả');

  const categories: ('Tất cả' | FoodCategory)[] = ['Tất cả', ...FOOD_CATEGORIES];

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return inventory
      .filter((item) => {
        const matchesCategory =
          selectedCategory === 'Tất cả' || item.category === selectedCategory;
        const matchesSearch =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate));
  }, [inventory, searchQuery, selectedCategory]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-[#1A241E]">Kho thực phẩm</h1>
          <p className="text-xs text-[#4D5D53]">
            Đang có {inventory.length} món trong tủ lạnh của bạn
          </p>
        </div>
        <button
          type="button"
          onClick={onAddFood}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#166534] text-white px-3.5 text-xs font-semibold hover:bg-[#14532D] transition shrink-0"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Thêm món</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <label htmlFor="inventory-search" className="sr-only">
          Tìm kiếm thực phẩm
        </label>
        <SearchIcon className="w-4 h-4 text-[#4D5D53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id="inventory-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Tìm theo tên món (ví dụ: Cà chua, Trứng)..."
          className="w-full min-h-[44px] rounded-xl bg-white border border-[#E2DFD3] pl-10 pr-3.5 text-sm text-[#1A241E] placeholder:text-[#6B7A70] focus:border-[#166534] focus:outline-none"
        />
      </div>

      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Lọc theo danh mục thực phẩm"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                active
                  ? 'bg-[#166534] text-white'
                  : 'bg-white border border-[#E2DFD3] text-[#4D5D53] hover:bg-[#F3F8F4]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Inventory List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E2DFD3] p-6 text-center space-y-3">
          <p className="text-sm font-semibold text-[#1A241E]">
            {inventory.length === 0
              ? 'Kho thực phẩm của bạn đang trống'
              : 'Không tìm thấy thực phẩm phù hợp'}
          </p>
          <p className="text-xs text-[#4D5D53]">
            {inventory.length === 0
              ? 'Hãy thêm thực phẩm mới hoặc dùng tính năng Quét AI để lưu nguyên liệu vào tủ.'
              : 'Thử đổi từ khóa tìm kiếm hoặc chọn lại danh mục Tất cả.'}
          </p>
          {inventory.length === 0 ? (
            <button
              type="button"
              onClick={onAddFood}
              className="min-h-[44px] px-4 rounded-xl bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D] transition"
            >
              Thêm thực phẩm ngay
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Tất cả');
              }}
              className="min-h-[44px] px-4 rounded-xl bg-[#E5F3EA] text-[#166534] text-xs font-semibold hover:bg-[#D1EAD9] transition"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredItems.map((item) => {
            const daysLeft = getDaysUntilExpiry(item.expiryDate);
            const badge = getExpiryLabel(daysLeft);
            return (
              <li
                key={item.id}
                className="rounded-2xl bg-white border border-[#E2DFD3] p-3.5 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <FoodImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="text-sm font-bold text-[#1A241E] truncate">
                          {item.name}
                        </h2>
                        <p className="text-xs text-[#4D5D53] mt-0.5">
                          {item.quantity} {item.unit} • {item.category}
                          {item.priceVND ? ` • ${formatVND(item.priceVND)}` : ''}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${
                          badge.tone === 'urgent'
                            ? 'bg-[#FEE2E2] text-[#991B1B]'
                            : badge.tone === 'soon'
                            ? 'bg-[#FEF3C7] text-[#92400E]'
                            : 'bg-[#E5F3EA] text-[#166534]'
                        }`}
                      >
                        {badge.text}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[11px] text-[#4D5D53]">
                      <span>Ngày mua: {formatDateVN(item.purchaseDate)}</span>
                      <span>Hạn nhập: {formatDateVN(item.expiryDate)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0EDE3]">
                  <div className="flex items-center gap-1.5">
                    <div className="inline-flex items-center rounded-xl bg-[#FAF8F2] border border-[#E2DFD3]">
                      <button
                        type="button"
                        onClick={() => onAdjustQuantity(item.id, -1)}
                        aria-label={`Giảm số lượng ${item.name}`}
                        className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-sm font-bold text-[#1A241E] hover:bg-[#E5F3EA] rounded-l-xl transition"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-semibold text-[#1A241E] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAdjustQuantity(item.id, 1)}
                        aria-label={`Tăng số lượng ${item.name}`}
                        className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-sm font-bold text-[#1A241E] hover:bg-[#E5F3EA] rounded-r-xl transition"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onTogglePriority(item.id)}
                      aria-pressed={Boolean(item.isPrioritized)}
                      className={`min-h-[40px] inline-flex items-center gap-1 px-2.5 rounded-xl text-xs font-medium transition ${
                        item.isPrioritized
                          ? 'bg-[#FEF3C7] text-[#92400E]'
                          : 'bg-[#FAF8F2] text-[#4D5D53] hover:bg-[#F0EDE3]'
                      }`}
                    >
                      <StarIcon className="w-3.5 h-3.5" filled={Boolean(item.isPrioritized)} />
                      <span>{item.isPrioritized ? 'Ưu tiên' : 'Ưu tiên'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditFood(item)}
                      aria-label={`Chỉnh sửa ${item.name}`}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl bg-[#FAF8F2] text-[#1A241E] hover:bg-[#E5F3EA] hover:text-[#166534] transition"
                    >
                      <EditIcon className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteFood(item.id)}
                      aria-label={`Xóa ${item.name}`}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl bg-[#FAF8F2] text-[#991B1B] hover:bg-[#FEE2E2] transition"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
