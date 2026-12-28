import React, { useEffect, useState } from 'react';
import { FoodCategory, FoodItem } from '../types';
import {
  CATEGORY_DEFAULT_IMAGES,
  FOOD_CATEGORIES,
  getRelativeDateISO,
} from '../data/sampleData';
import { CloseIcon } from './Icons';

interface FoodFormModalProps {
  isOpen: boolean;
  editingItem: FoodItem | null;
  onClose: () => void;
  onSave: (itemData: Omit<FoodItem, 'id'>, existingId?: string) => void;
}

export const FoodFormModal: React.FC<FoodFormModalProps> = ({
  isOpen,
  editingItem,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<FoodCategory>('Rau củ');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('quả');
  const [purchaseDate, setPurchaseDate] = useState(getRelativeDateISO(0));
  const [expiryDate, setExpiryDate] = useState(getRelativeDateISO(3));
  const [priceVND, setPriceVND] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingItem) {
      setName(editingItem.name);
      setCategory(editingItem.category);
      setQuantity(String(editingItem.quantity));
      setUnit(editingItem.unit);
      setPurchaseDate(editingItem.purchaseDate);
      setExpiryDate(editingItem.expiryDate);
      setPriceVND(editingItem.priceVND ? String(editingItem.priceVND) : '');
    } else {
      setName('');
      setCategory('Rau củ');
      setQuantity('1');
      setUnit('quả');
      setPurchaseDate(getRelativeDateISO(0));
      setExpiryDate(getRelativeDateISO(3));
      setPriceVND('');
    }
    setError('');
  }, [isOpen, editingItem]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedQty = Number(quantity);
    if (!trimmedName) {
      setError('Vui lòng nhập tên thực phẩm.');
      return;
    }
    if (!parsedQty || parsedQty <= 0) {
      setError('Số lượng phải lớn hơn 0.');
      return;
    }
    if (!expiryDate) {
      setError('Vui lòng chọn ngày hết hạn dự kiến.');
      return;
    }

    onSave(
      {
        name: trimmedName,
        category,
        quantity: parsedQty,
        unit: unit.trim() || 'phần',
        purchaseDate,
        expiryDate,
        priceVND: priceVND ? Number(priceVND) : undefined,
        imageUrl: editingItem?.imageUrl || CATEGORY_DEFAULT_IMAGES[category],
        isPrioritized: editingItem?.isPrioritized || false,
        reminderCompleted: editingItem?.reminderCompleted || false,
      },
      editingItem?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-2xl p-5 max-h-[90dvh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#E2DFD3]">
          <h2 id="food-modal-title" className="text-base font-bold text-[#1A241E]">
            {editingItem ? 'Chỉnh sửa thực phẩm' : 'Thêm thực phẩm mới'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-[#4D5D53] hover:bg-[#FAF8F2]"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 mt-4">
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-[#FEE2E2] text-[#991B1B] px-3 py-2 text-xs font-medium"
            >
              {error}
            </p>
          )}

          <div>
            <label
              htmlFor="food-name"
              className="block text-xs font-semibold text-[#1A241E] mb-1"
            >
              Tên thực phẩm *
            </label>
            <input
              id="food-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Cà chua, Trứng gà..."
              className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="food-category"
              className="block text-xs font-semibold text-[#1A241E] mb-1"
            >
              Danh mục
            </label>
            <select
              id="food-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as FoodCategory)}
              className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] bg-white px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
            >
              {FOOD_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="food-qty"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Số lượng *
              </label>
              <input
                id="food-qty"
                type="number"
                min="0.1"
                step="0.5"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="food-unit"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Đơn vị
              </label>
              <input
                id="food-unit"
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="quả, túi, hộp..."
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="food-purchase"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Ngày mua
              </label>
              <input
                id="food-purchase"
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="food-expiry"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Hạn sử dụng (tự nhập) *
              </label>
              <input
                id="food-expiry"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="food-price"
              className="block text-xs font-semibold text-[#1A241E] mb-1"
            >
              Giá ước tính (VNĐ, tùy chọn)
            </label>
            <input
              id="food-price"
              type="number"
              min="0"
              step="1000"
              value={priceVND}
              onChange={(e) => setPriceVND(e.target.value)}
              placeholder="Ví dụ: 20000"
              className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[44px] rounded-xl border border-[#E2DFD3] text-sm font-semibold text-[#4D5D53] hover:bg-[#FAF8F2]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[44px] rounded-xl bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D]"
            >
              {editingItem ? 'Lưu thay đổi' : 'Thêm vào kho'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
