import { FoodItem, Recipe } from '../types';
import { getDaysUntilExpiry } from '../data/sampleData';

export interface MatchedRecipe {
  recipe: Recipe;
  matchedIngredients: string[];
  missingIngredients: string[];
  usesPrioritized: boolean;
  usesExpiringSoon: boolean;
  matchRatio: number;
  score: number;
}

export function matchRecipesWithInventory(
  recipes: Recipe[],
  inventory: FoodItem[]
): MatchedRecipe[] {
  return recipes
    .map((recipe) => {
      const matchedIngredients: string[] = [];
      const missingIngredients: string[] = [];
      let usesPrioritized = false;
      let usesExpiringSoon = false;

      for (const ing of recipe.ingredients) {
        const found = inventory.find((item) => {
          const itemName = item.name.toLowerCase();
          return ing.matchKeywords.some((kw) => itemName.includes(kw.toLowerCase()));
        });

        if (found) {
          matchedIngredients.push(ing.name);
          if (found.isPrioritized) {
            usesPrioritized = true;
          }
          if (getDaysUntilExpiry(found.expiryDate) <= 2) {
            usesExpiringSoon = true;
          }
        } else {
          missingIngredients.push(ing.name);
        }
      }

      const matchRatio =
        recipe.ingredients.length > 0
          ? matchedIngredients.length / recipe.ingredients.length
          : 0;

      // Score rewards ingredient availability, prioritized items, and expiring-soon items
      const score =
        matchRatio * 100 +
        (usesPrioritized ? 25 : 0) +
        (usesExpiringSoon ? 20 : 0) -
        missingIngredients.length * 10;

      return {
        recipe,
        matchedIngredients,
        missingIngredients,
        usesPrioritized,
        usesExpiringSoon,
        matchRatio,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);
}
