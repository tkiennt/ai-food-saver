import React from 'react';
import { FoodItem } from '../types';
import {
  formatDateVN,
  getDaysUntilExpiry,
  getExpiryLabel,
} from '../data/sampleData';
import { FoodImage } from './FoodImage';
import { AlertIcon, CheckIcon } from './Icons';

interface FoodRemindersProps {
  inventory: FoodItem[];
  onToggleReminderCompleted: (id: string) => void;
  onGoToInventory: () => void;
}

export const FoodReminders: React.FC<FoodRemindersProps> = ({
  inventory,
  onToggleReminderCompleted,
  onGoToInventory,
}) => {
  const sortedItems = [...inventory].sort(
    (a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate)
  );

  const urgentCount = sortedItems.filter(
    (item) => getDaysUntilExpiry(item.expiryDate) <= 2 && !item.reminderCompleted
  ).length;
  const completedCount = sortedItems.filter((item) => item.reminderCompleted).length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-[#1A241E]">Nhắc nhở thực phẩm</h1>
        <p className="text-xs text-[#4D5D53] mt-0.5">
          Theo dõi theo hạn sử dụng bạn đã nhập và đánh dấu khi đã kiểm tra.
        </p>
      </div>

      {/* Responsible Food Safety Disclaimer */}
      <div
        role="note"
        className="rounded-2xl bg-[#FEF3C7] border border-[#FDE68A] p-3.5 text-xs text-[#92400E] leading-relaxed"
      >
        <p className="font-semibold flex items-center gap-1.5">
          <AlertIcon className="w-4 h-4 shrink-0" />
          <span>Lưu ý về an toàn thực phẩm</span>
        </p>
        <p className="mt-1">
          Ứng dụng chỉ nhắc nhở dựa trên ngày bạn tự nhập, không thể xác định thực phẩm còn an toàn
          hay không chỉ qua hình ảnh hoặc ngày tháng. Hãy kiểm tra trực tiếp mùi, màu sắc và tình
          trạng thực phẩm trước khi dùng.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-white border border-[#E2DFD3] p-3">
          <p className="text-xs text-[#4D5D53]">Cần kiểm tra sớm</p>
          <p className="text-lg font-bold text-[#92400E] mt-0.5">{urgentCount} món</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E2DFD3] p-3">
          <p className="text-xs text-[#4D5D53]">Đã hoàn thành</p>
          <p className="text-lg font-bold text-[#166534] mt-0.5">
            {completedCount}/{sortedItems.length} món
          </p>
        </div>
      </div>

      {/* Reminder Checklist */}
      {sortedItems.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E2DFD3] p-6 text-center space-y-3">
          <p className="text-sm font-semibold text-[#1A241E]">Chưa có nhắc nhở nào</p>
          <p className="text-xs text-[#4D5D53]">
            Hãy thêm thực phẩm và ngày hết hạn trong Kho đồ để nhận nhắc nhở kiểm tra.
          </p>
          <button
            type="button"
            onClick={onGoToInventory}
            className="min-h-[44px] px-4 rounded-xl bg-[#166534] text-white text-xs font-semibold"
          >
            Mở kho đồ
          </button>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {sortedItems.map((item) => {
            const daysLeft = getDaysUntilExpiry(item.expiryDate);
            const badge = getExpiryLabel(daysLeft);
            const isSoon = daysLeft <= 2;
            const isDone = Boolean(item.reminderCompleted);

            return (
              <li
                key={item.id}
                className={`rounded-2xl border p-3.5 transition ${
                  isDone
                    ? 'bg-[#F5F7F5] border-[#E2DFD3] opacity-75'
                    : isSoon
                    ? 'bg-white border-[#F59E0B]'
                    : 'bg-white border-[#E2DFD3]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <FoodImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h2
                        className={`text-sm font-bold truncate ${
                          isDone ? 'line-through text-[#4D5D53]' : 'text-[#1A241E]'
                        }`}
                      >
                        {item.name}
                      </h2>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${
                          isDone
                            ? 'bg-[#E5F3EA] text-[#166534]'
                            : badge.tone === 'urgent'
                            ? 'bg-[#FEE2E2] text-[#991B1B]'
                            : badge.tone === 'soon'
                            ? 'bg-[#FEF3C7] text-[#92400E]'
                            : 'bg-[#E5F3EA] text-[#166534]'
                        }`}
                      >
                        {isDone ? 'Đã kiểm tra' : badge.text}
                      </span>
                    </div>

                    <p className="text-xs text-[#4D5D53] mt-0.5">
                      {item.quantity} {item.unit} • Hạn nhập: {formatDateVN(item.expiryDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#F0EDE3] flex justify-end">
                  <button
                    type="button"
                    onClick={() => onToggleReminderCompleted(item.id)}
                    aria-pressed={isDone}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-xl text-xs font-semibold transition ${
                      isDone
                        ? 'bg-white border border-[#E2DFD3] text-[#4D5D53] hover:bg-[#FAF8F2]'
                        : 'bg-[#166534] text-white hover:bg-[#14532D]'
                    }`}
                  >
                    <CheckIcon className="w-4 h-4" />
                    <span>{isDone ? 'Đánh dấu chưa kiểm tra' : 'Hoàn thành kiểm tra'}</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
