import React, { useEffect } from 'react';
import { MatchedRecipe } from '../utils/recipeMatcher';
import { FoodImage } from './FoodImage';
import { CheckIcon, ClockIcon, CloseIcon } from './Icons';

interface RecipeDetailModalProps {
  matchedRecipe: MatchedRecipe | null;
  onClose: () => void;
  onMarkCooked: (matched: MatchedRecipe) => void;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  matchedRecipe,
  onClose,
  onMarkCooked,
}) => {
  useEffect(() => {
    if (!matchedRecipe) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [matchedRecipe, onClose]);

  if (!matchedRecipe) return null;

  const { recipe, matchedIngredients } = matchedRecipe;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-2xl max-h-[90dvh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 w-full">
          <FoodImage
            src={recipe.imageUrl}
            alt={recipe.title}
            className="w-full h-48"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng công thức"
            className="absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full bg-white/95 text-[#1A241E] flex items-center justify-center shadow"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#4D5D53]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#166534]">
                <ClockIcon className="w-4 h-4" />
                {recipe.cookTimeMinutes} phút
              </span>
              <span>Khẩu phần: {recipe.servings} người</span>
            </div>
            <h2 id="recipe-modal-title" className="text-lg font-bold text-[#1A241E] mt-1">
              {recipe.title}
            </h2>
            <p className="text-xs text-[#4D5D53] mt-1 leading-relaxed">
              {recipe.description}
            </p>
          </div>

          <section aria-labelledby="ingredients-heading" className="space-y-2">
            <h3 id="ingredients-heading" className="text-sm font-bold text-[#1A241E]">
              Nguyên liệu
            </h3>
            <ul className="space-y-1.5">
              {recipe.ingredients.map((ing) => {
                const isMatched = matchedIngredients.includes(ing.name);
                return (
                  <li
                    key={ing.name}
                    className="flex items-center justify-between rounded-xl bg-[#FAF8F2] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[#1A241E]">
                      {ing.name} ({ing.amount})
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isMatched ? 'text-[#166534]' : 'text-[#92400E]'
                      }`}
                    >
                      {isMatched && <CheckIcon className="w-3.5 h-3.5" />}
                      {isMatched ? 'Có sẵn' : 'Cần thêm'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="steps-heading" className="space-y-2">
            <h3 id="steps-heading" className="text-sm font-bold text-[#1A241E]">
              Các bước thực hiện
            </h3>
            <ol className="space-y-2">
              {recipe.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-xs text-[#1A241E] leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-[#166534] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[44px] rounded-xl border border-[#E2DFD3] text-sm font-semibold text-[#4D5D53] hover:bg-[#FAF8F2]"
            >
              Đóng
            </button>
            {matchedIngredients.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onMarkCooked(matchedRecipe);
                  onClose();
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D]"
              >
                Đã nấu món này
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
