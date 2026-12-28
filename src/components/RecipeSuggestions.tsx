import React, { useState } from 'react';
import { Recipe } from '../types';
import { MatchedRecipe } from '../utils/recipeMatcher';
import { FoodImage } from './FoodImage';
import { ClockIcon, RecipeIcon, StarIcon } from './Icons';

interface RecipeSuggestionsProps {
  matchedRecipes: MatchedRecipe[];
  onSelectRecipe: (recipe: Recipe) => void;
}

export const RecipeSuggestions: React.FC<RecipeSuggestionsProps> = ({
  matchedRecipes,
  onSelectRecipe,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPick, setGeneratedPick] = useState<MatchedRecipe | null>(null);

  const handleGenerateRecipe = () => {
    if (matchedRecipes.length === 0) return;
    setIsGenerating(true);
    window.setTimeout(() => {
      // Pick among top matching recipes so each click feels responsive and relevant
      const topPool = matchedRecipes.slice(0, Math.min(3, matchedRecipes.length));
      const nextIndex =
        generatedPick && topPool.length > 1
          ? (topPool.findIndex((r) => r.recipe.id === generatedPick.recipe.id) + 1) %
            topPool.length
          : 0;
      setGeneratedPick(topPool[nextIndex]);
      setIsGenerating(false);
    }, 600);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-[#1A241E]">Gợi ý công thức AI</h1>
          <p className="text-xs text-[#4D5D53] mt-0.5">
            Đối chiếu nguyên liệu sẵn có và ưu tiên món cần dùng sớm.
          </p>
        </div>
      </div>

      {/* Generate Recipe Action */}
      <div className="rounded-2xl bg-[#E5F3EA] border border-[#C6E6D0] p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[#14532D]">
              Chưa biết hôm nay nấu gì?
            </h2>
            <p className="text-xs text-[#166534] mt-0.5">
              AI mô phỏng sẽ chọn món khớp nhất với tủ lạnh hiện tại của bạn.
            </p>
          </div>
          <RecipeIcon className="w-6 h-6 text-[#166534] shrink-0" />
        </div>

        <button
          type="button"
          onClick={handleGenerateRecipe}
          disabled={isGenerating || matchedRecipes.length === 0}
          className="w-full min-h-[44px] rounded-xl bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] disabled:opacity-60 transition"
        >
          {isGenerating ? 'Đang ghép nguyên liệu...' : 'Tạo công thức AI'}
        </button>

        {generatedPick && !isGenerating && (
          <div className="rounded-xl bg-white border border-[#C6E6D0] p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#166534]">
                Đề xuất phù hợp nhất lúc này:
              </p>
              <p className="text-sm font-bold text-[#1A241E] truncate">
                {generatedPick.recipe.title}
              </p>
              <p className="text-xs text-[#4D5D53]">
                Có sẵn: {generatedPick.matchedIngredients.join(', ') || 'Chưa khớp nguyên liệu'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectRecipe(generatedPick.recipe)}
              className="min-h-[44px] px-3 rounded-xl bg-[#E5F3EA] text-[#166534] text-xs font-semibold shrink-0"
            >
              Xem món
            </button>
          </div>
        )}
      </div>

      {/* Recipe List */}
      {matchedRecipes.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E2DFD3] p-6 text-center text-sm text-[#4D5D53]">
          Chưa có công thức nào khả dụng. Hãy thêm nguyên liệu vào kho đồ trước.
        </div>
      ) : (
        <ul className="space-y-3">
          {matchedRecipes.map((entry) => {
            const {
              recipe,
              matchedIngredients,
              missingIngredients,
              usesPrioritized,
              usesExpiringSoon,
            } = entry;

            return (
              <li key={recipe.id}>
                <button
                  type="button"
                  onClick={() => onSelectRecipe(recipe)}
                  className="w-full text-left rounded-2xl bg-white border border-[#E2DFD3] overflow-hidden hover:border-[#166534]/50 transition"
                >
                  <div className="flex gap-3 p-3.5">
                    <FoodImage
                      src={recipe.imageUrl}
                      alt={recipe.title}
                      className="w-24 h-24 rounded-xl"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#166534]">
                          Khớp {matchedIngredients.length}/{recipe.ingredients.length} nguyên liệu
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#4D5D53]">
                          <ClockIcon className="w-3.5 h-3.5" />
                          {recipe.cookTimeMinutes} phút
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-[#1A241E] mt-1">
                        {recipe.title}
                      </h3>
                      <p className="text-xs text-[#4D5D53] mt-1 line-clamp-2">
                        {recipe.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {(usesPrioritized || usesExpiringSoon) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] text-[11px] font-semibold">
                            <StarIcon className="w-3 h-3" filled />
                            {usesPrioritized
                              ? 'Dùng nguyên liệu ưu tiên'
                              : 'Giải quyết đồ sắp hết hạn'}
                          </span>
                        )}
                        {missingIngredients.length === 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-[#E5F3EA] text-[#166534] text-[11px] font-semibold">
                            Đủ nguyên liệu
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
