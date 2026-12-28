import React, { useRef, useState } from 'react';
import { FoodCategory, FoodItem, ScanSample } from '../types';
import {
  CATEGORY_DEFAULT_IMAGES,
  FOOD_CATEGORIES,
  SCAN_SAMPLES,
  getRelativeDateISO,
} from '../data/sampleData';
import { FoodImage } from './FoodImage';
import { CheckIcon, ScanIcon, UploadIcon } from './Icons';

interface ScanFoodProps {
  onAddScannedItem: (item: Omit<FoodItem, 'id'>) => void;
  onGoToInventory: () => void;
}

export const ScanFood: React.FC<ScanFoodProps> = ({
  onAddScannedItem,
  onGoToInventory,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [detectedSample, setDetectedSample] = useState<ScanSample | null>(null);

  // Editable confirmation fields
  const [editName, setEditName] = useState('');
  const [editCategory, setEditCategory] = useState<FoodCategory>('Rau củ');
  const [editQuantity, setEditQuantity] = useState('1');
  const [editUnit, setEditUnit] = useState('quả');
  const [editExpiry, setEditExpiry] = useState(getRelativeDateISO(3));
  const [savedSuccess, setSavedSuccess] = useState(false);

  const runSimulatedScan = (sample: ScanSample, customImageUrl?: string) => {
    setSavedSuccess(false);
    setDetectedSample(null);
    setPreviewUrl(customImageUrl || sample.imageUrl);
    setIsScanning(true);

    window.setTimeout(() => {
      setIsScanning(false);
      setDetectedSample(sample);
      setEditName(sample.detectedName);
      setEditCategory(sample.category);
      setEditQuantity(String(sample.quantity));
      setEditUnit(sample.unit);
      setEditExpiry(getRelativeDateISO(sample.suggestedDays));
    }, 1000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    const lowerName = file.name.toLowerCase();

    // Match sample by filename keyword if present, otherwise default to Tomato
    let matched = SCAN_SAMPLES[0];
    if (lowerName.includes('bo') || lowerName.includes('avocado')) {
      matched = SCAN_SAMPLES[1];
    } else if (lowerName.includes('ga') || lowerName.includes('chicken')) {
      matched = SCAN_SAMPLES[2];
    } else if (lowerName.includes('chuoi') || lowerName.includes('banana')) {
      matched = SCAN_SAMPLES[3];
    } else if (lowerName.includes('pho') || lowerName.includes('cheese')) {
      matched = SCAN_SAMPLES[4];
    }

    runSimulatedScan(matched, objectUrl);
    e.target.value = '';
  };

  const handleConfirmAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;

    onAddScannedItem({
      name: editName.trim(),
      category: editCategory,
      quantity: Math.max(0.5, Number(editQuantity) || 1),
      unit: editUnit.trim() || 'phần',
      purchaseDate: getRelativeDateISO(0),
      expiryDate: editExpiry,
      priceVND: detectedSample?.priceVND,
      imageUrl: previewUrl || detectedSample?.imageUrl || CATEGORY_DEFAULT_IMAGES[editCategory],
      isPrioritized: false,
      reminderCompleted: false,
    });

    setSavedSuccess(true);
    setDetectedSample(null);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-[#1A241E]">Quét nhận diện thực phẩm</h1>
        <p className="text-xs text-[#4D5D53] mt-0.5">
          Chụp hoặc tải ảnh để AI gợi ý tên nguyên liệu trước khi lưu vào kho.
        </p>
      </div>

      {/* Prototype Simulation Notice */}
      <div
        role="note"
        className="rounded-xl bg-[#FEF3C7] border border-[#FDE68A] px-3.5 py-2.5 text-xs text-[#92400E] leading-relaxed"
      >
        <span className="font-semibold">Lưu ý nguyên mẫu:</span> Tính năng nhận diện hình ảnh AI
        đang được mô phỏng bằng dữ liệu mẫu để phục vụ thuyết trình, không kết nối máy chủ AI bên ngoài.
      </div>

      {/* Camera / Upload Frame */}
      <div className="rounded-2xl bg-white border border-[#E2DFD3] p-4 space-y-3.5">
        <div className="relative h-52 w-full rounded-xl overflow-hidden bg-[#F5F2E9] border border-dashed border-[#C7C2B4] flex flex-col items-center justify-center">
          {previewUrl ? (
            <>
              <FoodImage
                src={previewUrl}
                alt="Ảnh thực phẩm đang quét"
                className="w-full h-52"
              />
              {isScanning && (
                <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center text-white">
                  <div className="scan-beam absolute left-4 right-4 h-0.5 bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
                  <p className="text-xs font-semibold bg-black/60 px-3 py-1.5 rounded-lg">
                    Đang phân tích hình ảnh...
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="text-center px-4 space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#E5F3EA] text-[#166534] flex items-center justify-center mx-auto">
                <ScanIcon className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-[#1A241E]">
                Tải ảnh thực phẩm hoặc chọn mẫu bên dưới
              </p>
              <p className="text-xs text-[#4D5D53]">
                Hỗ trợ chụp trực tiếp trên điện thoại hoặc chọn ảnh có sẵn
              </p>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Chọn hoặc chụp ảnh thực phẩm"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isScanning}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] disabled:opacity-60 transition"
        >
          <UploadIcon className="w-4 h-4" />
          <span>{isScanning ? 'Đang quét ảnh...' : 'Chụp / Tải ảnh thực phẩm'}</span>
        </button>
      </div>

      {/* 1-Tap Sample Presets for Live Demo */}
      <section aria-labelledby="sample-scan-heading" className="space-y-2">
        <h2 id="sample-scan-heading" className="text-xs font-semibold text-[#4D5D53]">
          Chọn nhanh ảnh mẫu để mô phỏng quét AI:
        </h2>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SCAN_SAMPLES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              disabled={isScanning}
              onClick={() => runSimulatedScan(sample)}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-white border border-[#E2DFD3] px-3 py-1.5 text-xs font-semibold text-[#1A241E] hover:border-[#166534] shrink-0 transition"
            >
              <FoodImage
                src={sample.imageUrl}
                alt={sample.label}
                className="w-6 h-6 rounded-md"
              />
              <span>{sample.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Detection Confirmation Card */}
      {detectedSample && !isScanning && (
        <form
          onSubmit={handleConfirmAdd}
          className="rounded-2xl bg-white border-2 border-[#166534] p-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#166534]">
                Kết quả nhận diện mô phỏng ({detectedSample.confidence}%)
              </p>
              <h2 className="text-base font-bold text-[#1A241E]">
                Đã nhận diện: {detectedSample.detectedName}
              </h2>
            </div>
          </div>

          <p className="text-xs text-[#4D5D53]">
            Bạn có thể kiểm tra và chỉnh sửa lại thông tin trước khi lưu vào kho đồ.
          </p>

          <div>
            <label
              htmlFor="scan-name"
              className="block text-xs font-semibold text-[#1A241E] mb-1"
            >
              Tên thực phẩm
            </label>
            <input
              id="scan-name"
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="scan-category"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Danh mục
              </label>
              <select
                id="scan-category"
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value as FoodCategory)}
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] bg-white px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              >
                {FOOD_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="scan-expiry"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Hạn sử dụng dự kiến
              </label>
              <input
                id="scan-expiry"
                type="date"
                value={editExpiry}
                onChange={(e) => setEditExpiry(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="scan-qty"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Số lượng
              </label>
              <input
                id="scan-qty"
                type="number"
                min="0.5"
                step="0.5"
                value={editQuantity}
                onChange={(e) => setEditQuantity(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="scan-unit"
                className="block text-xs font-semibold text-[#1A241E] mb-1"
              >
                Đơn vị
              </label>
              <input
                id="scan-unit"
                type="text"
                value={editUnit}
                onChange={(e) => setEditUnit(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#E2DFD3] px-3 text-sm text-[#1A241E] focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] rounded-xl bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition"
          >
            Xác nhận & Lưu vào kho đồ
          </button>
        </form>
      )}

      {savedSuccess && (
        <div
          role="status"
          className="rounded-2xl bg-[#E5F3EA] border border-[#BBF7D0] p-4 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[#166534]">
            <CheckIcon className="w-4 h-4 shrink-0" />
            <span>Đã thêm thực phẩm vào kho đồ!</span>
          </div>
          <button
            type="button"
            onClick={onGoToInventory}
            className="min-h-[44px] px-3 rounded-xl bg-[#166534] text-white text-xs font-semibold shrink-0"
          >
            Xem kho đồ
          </button>
        </div>
      )}
    </div>
  );
};
