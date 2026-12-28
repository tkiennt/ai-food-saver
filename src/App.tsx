import React, { useEffect, useMemo, useState } from 'react';
import { FoodItem, Recipe, TabId } from './types';
import {
  SAMPLE_RECIPES,
  createInitialInventory,
  getDaysUntilExpiry,
} from './data/sampleData';
import { matchRecipesWithInventory } from './utils/recipeMatcher';
import { HomeDashboard } from './components/HomeDashboard';
import { FoodInventory } from './components/FoodInventory';
import { ScanFood } from './components/ScanFood';
import { RecipeSuggestions } from './components/RecipeSuggestions';
import { FoodReminders } from './components/FoodReminders';
import { FoodFormModal } from './components/FoodFormModal';
import { RecipeDetailModal } from './components/RecipeDetailModal';
import {
  BellIcon,
  CheckIcon,
  HomeIcon,
  InventoryIcon,
  LeafBrandIcon,
  RecipeIcon,
  ScanIcon,
} from './components/Icons';

const STORAGE_KEY = 'ai_food_saver_inventory_vi_v2';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [inventory, setInventory] = useState<FoodItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to initial sample data
    }
    return createInitialInventory();
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory));
    } catch {
      // Ignore storage quota errors
    }
  }, [inventory]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const matchedRecipes = useMemo(
    () => matchRecipesWithInventory(SAMPLE_RECIPES, inventory),
    [inventory]
  );

  const selectedMatchedRecipe = useMemo(
    () =>
      selectedRecipe
        ? matchedRecipes.find((m) => m.recipe.id === selectedRecipe.id) || null
        : null,
    [selectedRecipe, matchedRecipes]
  );

  const urgentReminderCount = useMemo(
    () =>
      inventory.filter(
        (item) => getDaysUntilExpiry(item.expiryDate) <= 2 && !item.reminderCompleted
      ).length,
    [inventory]
  );

  const handleSaveFood = (itemData: Omit<FoodItem, 'id'>, existingId?: string) => {
    if (existingId) {
      setInventory((prev) =>
        prev.map((item) => (item.id === existingId ? { ...itemData, id: existingId } : item))
      );
      showToast(`Đã cập nhật "${itemData.name}".`);
    } else {
      const newItem: FoodItem = {
        ...itemData,
        id: `item-${Date.now()}`,
      };
      setInventory((prev) => [newItem, ...prev]);
      showToast(`Đã thêm "${itemData.name}" vào kho đồ.`);
    }
  };

  const handleDeleteFood = (id: string) => {
    const target = inventory.find((item) => item.id === id);
    setInventory((prev) => prev.filter((item) => item.id !== id));
    if (target) {
      showToast(`Đã xóa "${target.name}" khỏi kho đồ.`);
    }
  };

  const handleTogglePriority = (id: string) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isPrioritized: !item.isPrioritized } : item
      )
    );
  };

  const handleAdjustQuantity = (id: string, delta: number) => {
    const target = inventory.find((item) => item.id === id);
    if (!target) return;
    const step = target.unit === 'g' ? delta * 100 : delta;
    const nextQty = Number((target.quantity + step).toFixed(1));
    if (nextQty <= 0) {
      setInventory((prev) => prev.filter((item) => item.id !== id));
      showToast(`Đã dùng hết "${target.name}" và cập nhật kho.`);
    } else {
      setInventory((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
      );
    }
  };

  const handleMarkCooked = (matched: import('./utils/recipeMatcher').MatchedRecipe) => {
    const keywords = matched.recipe.ingredients.flatMap((ing) =>
      ing.matchKeywords.map((kw) => kw.toLowerCase())
    );
    setInventory((prev) =>
      prev
        .map((item) => {
          const itemLower = item.name.toLowerCase();
          const isUsed = keywords.some((kw) => itemLower.includes(kw));
          if (!isUsed) return item;
          const step = item.unit === 'g' ? 100 : 1;
          const nextQty = Number((item.quantity - step).toFixed(1));
          return nextQty <= 0 ? null : { ...item, quantity: nextQty };
        })
        .filter((item): item is FoodItem => item !== null)
    );
    showToast(`Đã nấu "${matched.recipe.title}" và trừ nguyên liệu trong kho.`);
  };

  const handleToggleReminderCompleted = (id: string) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, reminderCompleted: !item.reminderCompleted }
          : item
      )
    );
  };

  const handleResetDemo = () => {
    setInventory(createInitialInventory());
    showToast('Đã khôi phục dữ liệu mẫu ban đầu.');
  };

  const navItems: { id: TabId; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'home', label: 'Trang chủ', icon: <HomeIcon className="w-5 h-5" /> },
    { id: 'inventory', label: 'Kho đồ', icon: <InventoryIcon className="w-5 h-5" /> },
    { id: 'scan', label: 'Quét AI', icon: <ScanIcon className="w-5 h-5" /> },
    { id: 'recipes', label: 'Công thức', icon: <RecipeIcon className="w-5 h-5" /> },
    {
      id: 'reminders',
      label: 'Nhắc nhở',
      icon: <BellIcon className="w-5 h-5" />,
      badge: urgentReminderCount,
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#ECEAE0] sm:py-5 sm:px-4 flex justify-center">
      {/* Mobile-First Consumer App Shell (default phone width centered on desktop) */}
      <div className="w-full max-w-[430px] min-h-[100dvh] sm:min-h-[820px] sm:max-h-[900px] bg-[#FAF8F2] sm:rounded-[28px] sm:border sm:border-[#D9D5C7] sm:shadow-xl flex flex-col relative overflow-hidden">
        {/* Compact Sticky Header */}
        <header className="sticky top-0 z-30 bg-[#FAF8F2]/95 backdrop-blur-sm border-b border-[#E2DFD3] px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#166534] text-white flex items-center justify-center shrink-0">
              <LeafBrandIcon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <span className="block text-sm font-bold text-[#1A241E] leading-tight truncate">
                AI Food Saver
              </span>
              <span className="block text-[11px] text-[#4D5D53] leading-tight truncate">
                Tự động lưu trên thiết bị
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="min-h-[44px] px-2.5 rounded-xl text-[11px] font-semibold text-[#166534] hover:bg-[#E5F3EA] transition shrink-0"
          >
            Khôi phục mẫu
          </button>
        </header>

        {/* Scrollable Main Content (with bottom padding reserved for bottom nav) */}
        <main className="flex-1 overflow-y-auto px-4 pt-4 pb-24">
          {activeTab === 'home' && (
            <HomeDashboard
              inventory={inventory}
              topRecipe={matchedRecipes[0]}
              onNavigate={setActiveTab}
              onOpenAddFood={() => {
                setEditingItem(null);
                setIsFormOpen(true);
              }}
              onSelectRecipe={(recipe) => setSelectedRecipe(recipe)}
            />
          )}

          {activeTab === 'inventory' && (
            <FoodInventory
              inventory={inventory}
              onAddFood={() => {
                setEditingItem(null);
                setIsFormOpen(true);
              }}
              onEditFood={(item) => {
                setEditingItem(item);
                setIsFormOpen(true);
              }}
              onDeleteFood={handleDeleteFood}
              onTogglePriority={handleTogglePriority}
              onAdjustQuantity={handleAdjustQuantity}
            />
          )}

          {activeTab === 'scan' && (
            <ScanFood
              onAddScannedItem={(itemData) => handleSaveFood(itemData)}
              onGoToInventory={() => setActiveTab('inventory')}
            />
          )}

          {activeTab === 'recipes' && (
            <RecipeSuggestions
              matchedRecipes={matchedRecipes}
              onSelectRecipe={(recipe) => setSelectedRecipe(recipe)}
            />
          )}

          {activeTab === 'reminders' && (
            <FoodReminders
              inventory={inventory}
              onToggleReminderCompleted={handleToggleReminderCompleted}
              onGoToInventory={() => setActiveTab('inventory')}
            />
          )}
        </main>

        {/* Toast Feedback */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="absolute bottom-20 left-4 right-4 z-40 rounded-xl bg-[#1A241E] text-white px-3.5 py-2.5 text-xs font-medium shadow-lg flex items-center gap-2"
          >
            <CheckIcon className="w-4 h-4 text-[#4ADE80] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Fixed Bottom Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="sticky bottom-0 z-30 bg-white border-t border-[#E2DFD3] px-1.5 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]"
        >
          <ul className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-0.5 px-1 transition relative ${
                      isActive
                        ? 'bg-[#E5F3EA] text-[#166534] font-bold'
                        : 'text-[#4D5D53] hover:bg-[#FAF8F2] font-medium'
                    }`}
                  >
                    <span className="relative">
                      {item.icon}
                      {typeof item.badge === 'number' && item.badge > 0 && (
                        <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#B45309] text-white text-[10px] font-bold flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] leading-tight truncate max-w-full">
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Modals */}
        <FoodFormModal
          isOpen={isFormOpen}
          editingItem={editingItem}
          onClose={() => {
            setIsFormOpen(false);
            setEditingItem(null);
          }}
          onSave={handleSaveFood}
        />

        <RecipeDetailModal
          matchedRecipe={selectedMatchedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onMarkCooked={handleMarkCooked}
        />
      </div>
    </div>
  );
}

export default App;
