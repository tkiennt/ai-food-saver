import { FoodCategory, FoodItem, Recipe, ScanSample } from '../types';

export const FOOD_CATEGORIES: FoodCategory[] = [
  'Rau củ',
  'Trái cây',
  'Thịt cá',
  'Sữa & Chế phẩm',
  'Khác',
];

export function getRelativeDateISO(offsetDays: number): string {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDaysUntilExpiry(expiryDateISO: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [y, m, d] = expiryDateISO.split('-').map(Number);
  if (!y || !m || !d) return 0;
  const target = new Date(y, m - 1, d);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatDateVN(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
}

export function getExpiryLabel(daysLeft: number): {
  text: string;
  tone: 'urgent' | 'soon' | 'fresh';
} {
  if (daysLeft < 0) {
    return { text: `Quá hạn ${Math.abs(daysLeft)} ngày`, tone: 'urgent' };
  }
  if (daysLeft === 0) {
    return { text: 'Hôm nay', tone: 'urgent' };
  }
  if (daysLeft <= 2) {
    return { text: `Còn ${daysLeft} ngày`, tone: 'soon' };
  }
  return { text: `Còn ${daysLeft} ngày`, tone: 'fresh' };
}

export const CATEGORY_DEFAULT_IMAGES: Record<FoodCategory, string> = {
  'Rau củ':
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80',
  'Trái cây':
    'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=400&q=80',
  'Thịt cá':
    'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=400&q=80',
  'Sữa & Chế phẩm':
    'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80',
  'Khác':
    'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=80',
};

export function createInitialInventory(): FoodItem[] {
  return [
    {
      id: 'item-tomato',
      name: 'Cà chua',
      category: 'Rau củ',
      quantity: 4,
      unit: 'quả',
      purchaseDate: getRelativeDateISO(-3),
      expiryDate: getRelativeDateISO(2),
      priceVND: 20000,
      imageUrl:
        'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=400&q=80',
      isPrioritized: true,
      reminderCompleted: false,
    },
    {
      id: 'item-egg',
      name: 'Trứng gà',
      category: 'Khác',
      quantity: 6,
      unit: 'quả',
      purchaseDate: getRelativeDateISO(-4),
      expiryDate: getRelativeDateISO(5),
      priceVND: 21000,
      imageUrl:
        'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-carrot',
      name: 'Cà rốt',
      category: 'Rau củ',
      quantity: 3,
      unit: 'củ',
      purchaseDate: getRelativeDateISO(-5),
      expiryDate: getRelativeDateISO(1),
      priceVND: 15000,
      imageUrl:
        'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-milk',
      name: 'Sữa tươi',
      category: 'Sữa & Chế phẩm',
      quantity: 1,
      unit: 'hộp',
      purchaseDate: getRelativeDateISO(-2),
      expiryDate: getRelativeDateISO(0),
      priceVND: 32000,
      imageUrl:
        'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80',
      isPrioritized: true,
      reminderCompleted: false,
    },
    {
      id: 'item-greens',
      name: 'Rau cải xanh',
      category: 'Rau củ',
      quantity: 1,
      unit: 'túi',
      purchaseDate: getRelativeDateISO(-2),
      expiryDate: getRelativeDateISO(1),
      priceVND: 12000,
      imageUrl:
        'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-chicken',
      name: 'Ức gà phi lê',
      category: 'Thịt cá',
      quantity: 2,
      unit: 'miếng',
      purchaseDate: getRelativeDateISO(-1),
      expiryDate: getRelativeDateISO(2),
      priceVND: 54000,
      imageUrl:
        'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=400&q=80',
      isPrioritized: true,
      reminderCompleted: false,
    },
    {
      id: 'item-salmon',
      name: 'Cá hồi phi lê',
      category: 'Thịt cá',
      quantity: 1,
      unit: 'khay',
      purchaseDate: getRelativeDateISO(-1),
      expiryDate: getRelativeDateISO(1),
      priceVND: 125000,
      imageUrl:
        'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-pork',
      name: 'Thịt ba chỉ',
      category: 'Thịt cá',
      quantity: 300,
      unit: 'g',
      purchaseDate: getRelativeDateISO(-2),
      expiryDate: getRelativeDateISO(3),
      priceVND: 48000,
      imageUrl:
        'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-banana',
      name: 'Chuối tiêu chín',
      category: 'Trái cây',
      quantity: 5,
      unit: 'quả',
      purchaseDate: getRelativeDateISO(-3),
      expiryDate: getRelativeDateISO(0),
      priceVND: 22000,
      imageUrl:
        'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-apple',
      name: 'Táo đỏ',
      category: 'Trái cây',
      quantity: 4,
      unit: 'quả',
      purchaseDate: getRelativeDateISO(-2),
      expiryDate: getRelativeDateISO(7),
      priceVND: 65000,
      imageUrl:
        'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-avocado',
      name: 'Quả bơ sáp',
      category: 'Trái cây',
      quantity: 2,
      unit: 'quả',
      purchaseDate: getRelativeDateISO(-2),
      expiryDate: getRelativeDateISO(2),
      priceVND: 38000,
      imageUrl:
        'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-yogurt',
      name: 'Sữa chua không đường',
      category: 'Sữa & Chế phẩm',
      quantity: 4,
      unit: 'hũ',
      purchaseDate: getRelativeDateISO(-3),
      expiryDate: getRelativeDateISO(6),
      priceVND: 28000,
      imageUrl:
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-cheese',
      name: 'Phô mai lát',
      category: 'Sữa & Chế phẩm',
      quantity: 1,
      unit: 'gói',
      purchaseDate: getRelativeDateISO(-4),
      expiryDate: getRelativeDateISO(9),
      priceVND: 45000,
      imageUrl:
        'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-tofu',
      name: 'Đậu hũ non',
      category: 'Khác',
      quantity: 2,
      unit: 'hộp',
      purchaseDate: getRelativeDateISO(-1),
      expiryDate: getRelativeDateISO(2),
      priceVND: 16000,
      imageUrl:
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-mushroom',
      name: 'Nấm kim châm',
      category: 'Rau củ',
      quantity: 1,
      unit: 'gói',
      purchaseDate: getRelativeDateISO(-2),
      expiryDate: getRelativeDateISO(3),
      priceVND: 14000,
      imageUrl:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
    {
      id: 'item-scallion',
      name: 'Hành lá',
      category: 'Rau củ',
      quantity: 1,
      unit: 'bó',
      purchaseDate: getRelativeDateISO(-2),
      expiryDate: getRelativeDateISO(1),
      priceVND: 8000,
      imageUrl:
        'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=400&q=80',
      isPrioritized: false,
      reminderCompleted: false,
    },
  ];
}

export const SAMPLE_RECIPES: Recipe[] = [
  {
    id: 'rec-tomato-egg',
    title: 'Trứng chiên cà chua',
    description:
      'Món ăn quen thuộc, nhanh gọn, tận dụng cà chua chín, trứng gà và hành lá sẵn có.',
    cookTimeMinutes: 12,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Cà chua', amount: '2 quả', matchKeywords: ['cà chua', 'tomato'] },
      { name: 'Trứng gà', amount: '3 quả', matchKeywords: ['trứng', 'egg'] },
      { name: 'Hành lá', amount: '1 ít', matchKeywords: ['hành'] },
    ],
    steps: [
      'Rửa sạch cà chua, bỏ cuống và thái múi cau hoặc hạt lựu nhỏ.',
      'Đập trứng gà ra bát, thêm chút nước mắm và tiêu rồi đánh tan đều.',
      'Phi thơm đầu hành trên chảo dầu nóng, cho cà chua vào xào mềm ra nước sốt.',
      'Đổ trứng vào đảo nhẹ hoặc chiên vàng hai mặt khoảng 3 phút, rắc hành lá rồi tắt bếp.',
    ],
    tags: ['Nhanh gọn', 'Món Việt'],
  },
  {
    id: 'rec-chicken-tomato',
    title: 'Ức gà áp chảo sốt cà chua',
    description:
      'Món giàu đạm cho bữa tối, giải quyết nhanh ức gà và cà chua đang ưu tiên dùng sớm.',
    cookTimeMinutes: 20,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Ức gà phi lê', amount: '2 miếng', matchKeywords: ['ức gà', 'gà'] },
      { name: 'Cà chua', amount: '2 quả', matchKeywords: ['cà chua', 'tomato'] },
      { name: 'Hành lá', amount: '1 ít', matchKeywords: ['hành'] },
    ],
    steps: [
      'Ướp ức gà với muối, tiêu và tỏi băm trong 10 phút.',
      'Áp chảo ức gà mỗi mặt 4 phút cho vàng đều rồi gắp ra đĩa.',
      'Dùng chính chảo đó xào nhuyễn cà chua băm thành sốt sệt, rưới lên thịt gà.',
    ],
    tags: ['Giàu đạm', 'Bữa tối'],
  },
  {
    id: 'rec-milk-banana-smoothie',
    title: 'Sinh tố chuối sữa tươi',
    description:
      'Thức uống 5 phút giúp dùng ngay chuối chín và hộp sữa tươi cần kiểm tra hôm nay.',
    cookTimeMinutes: 5,
    servings: 1,
    imageUrl:
      'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Sữa tươi', amount: '1 hộp', matchKeywords: ['sữa tươi', 'sữa'] },
      { name: 'Chuối tiêu chín', amount: '2 quả', matchKeywords: ['chuối'] },
    ],
    steps: [
      'Bóc vỏ chuối chín, cắt khoanh vừa.',
      'Cho chuối và sữa tươi vào máy xay cùng ít đá viên.',
      'Xay mịn 30 giây và thưởng thức ngay.',
    ],
    tags: ['Đồ uống', 'Dùng ngay'],
  },
  {
    id: 'rec-greens-tofu-soup',
    title: 'Canh rau cải nấu đậu hũ non',
    description:
      'Món canh thanh mát, nhẹ bụng từ rau cải xanh và đậu hũ non dễ làm trong 10 phút.',
    cookTimeMinutes: 10,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      {
        name: 'Rau cải xanh',
        amount: '1 túi',
        matchKeywords: ['rau cải', 'cải xanh', 'rau'],
      },
      { name: 'Đậu hũ non', amount: '1 hộp', matchKeywords: ['đậu hũ'] },
      { name: 'Hành lá', amount: '1 ít', matchKeywords: ['hành'] },
    ],
    steps: [
      'Nhặt và rửa sạch rau cải xanh, cắt khúc vừa ăn.',
      'Đun sôi 600 ml nước với ít hạt nêm, cho rau cải vào nấu 2 phút.',
      'Cắt đậu hũ non thành miếng vuông thả nhẹ vào nồi, đun sôi lại rồi rắc hành lá.',
    ],
    tags: ['Thanh mát', 'Ít dầu mỡ'],
  },
  {
    id: 'rec-salmon-carrot',
    title: 'Cá hồi áp chảo kèm cà rốt hấp',
    description:
      'Bữa ăn cân bằng dinh dưỡng với cá hồi phi lê áp chảo giòn da và cà rốt ngọt tự nhiên.',
    cookTimeMinutes: 18,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Cá hồi phi lê', amount: '1 khay', matchKeywords: ['cá hồi', 'cá'] },
      { name: 'Cà rốt', amount: '2 củ', matchKeywords: ['cà rốt'] },
    ],
    steps: [
      'Thấm khô cá hồi, ướp nhẹ muối và tiêu.',
      'Cắt cà rốt thành thanh dài, hấp hoặc luộc chín tới trong 6 phút.',
      'Áp chảo cá hồi mỗi mặt 3-4 phút đến khi chín vàng đều và bày ra đĩa.',
    ],
    tags: ['Bổ dưỡng', 'Bữa tối'],
  },
  {
    id: 'rec-pork-mushroom',
    title: 'Thịt ba chỉ cuộn nấm kim châm',
    description:
      'Món mặn đậm đà đưa cơm, kết hợp thịt ba chỉ thái mỏng và nấm kim châm giòn ngọt.',
    cookTimeMinutes: 18,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Thịt ba chỉ', amount: '300 g', matchKeywords: ['ba chỉ', 'thịt'] },
      { name: 'Nấm kim châm', amount: '1 gói', matchKeywords: ['nấm'] },
      { name: 'Hành lá', amount: '1 ít', matchKeywords: ['hành'] },
    ],
    steps: [
      'Cắt gốc nấm kim châm, rửa sạch và tách thành từng cụm nhỏ.',
      'Trải lát thịt ba chỉ mỏng, đặt cụm nấm vào cuộn tròn lại.',
      'Áp chảo đều các mặt đến khi thịt chín vàng, rưới 1 thìa nước tương và chút mật ong.',
    ],
    tags: ['Đưa cơm', 'Món mặn'],
  },
  {
    id: 'rec-avocado-egg-toast',
    title: 'Bơ nghiền trứng ốp la & phô mai',
    description:
      'Bữa sáng nhanh gọn giàu chất béo tốt từ quả bơ, trứng gà và phô mai lát.',
    cookTimeMinutes: 10,
    servings: 1,
    imageUrl:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Quả bơ sáp', amount: '1 quả', matchKeywords: ['bơ'] },
      { name: 'Trứng gà', amount: '2 quả', matchKeywords: ['trứng'] },
      { name: 'Phô mai lát', amount: '1 lát', matchKeywords: ['phô mai'] },
    ],
    steps: [
      'Bổ đôi quả bơ, lấy phần thịt nghiền nhẹ với chút muối tiêu.',
      'Chiên trứng ốp la lòng đào và đặt lát phô mai lên trên cho tan nhẹ.',
      'Dùng kèm bánh mì hoặc ăn trực tiếp.',
    ],
    tags: ['Bữa sáng', 'Nhanh gọn'],
  },
  {
    id: 'rec-apple-yogurt-bowl',
    title: 'Táo trộn sữa chua không đường',
    description:
      'Món tráng miệng hoặc bữa phụ mát lành từ táo giòn, chuối chín và sữa chua.',
    cookTimeMinutes: 5,
    servings: 1,
    imageUrl:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Táo đỏ', amount: '1 quả', matchKeywords: ['táo'] },
      { name: 'Sữa chua không đường', amount: '2 hũ', matchKeywords: ['sữa chua'] },
      { name: 'Chuối tiêu chín', amount: '1 quả', matchKeywords: ['chuối'] },
    ],
    steps: [
      'Rửa sạch táo, cắt hạt lựu; chuối bóc vỏ cắt khoanh.',
      'Cho trái cây vào bát, thêm sữa chua không đường và trộn đều.',
    ],
    tags: ['Bữa phụ', 'Không cần bếp'],
  },
  {
    id: 'rec-carrot-egg',
    title: 'Cà rốt xào trứng kiểu Hàn',
    description:
      'Cà rốt thái sợi giòn ngọt kết hợp trứng bùi béo, phù hợp cho bữa sáng hoặc ăn kèm cơm.',
    cookTimeMinutes: 15,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Cà rốt', amount: '2 củ', matchKeywords: ['cà rốt', 'carrot'] },
      { name: 'Trứng gà', amount: '2 quả', matchKeywords: ['trứng', 'egg'] },
    ],
    steps: [
      'Gọt vỏ cà rốt, rửa sạch và bào sợi mỏng đều.',
      'Làm nóng chảo với ít dầu ăn, cho cà rốt vào đảo đều 3 phút đến khi mềm nhẹ.',
      'Đánh tan trứng gà với chút muối, đổ trực tiếp lên phần cà rốt và đảo tơi.',
    ],
    tags: ['Bữa sáng', 'Tiết kiệm'],
  },
  {
    id: 'rec-fresh-salad',
    title: 'Salad cà chua rau xanh dầu giấm',
    description:
      'Món trộn tươi mát không cần nấu lâu, giữ trọn vị giòn của rau và cà chua.',
    cookTimeMinutes: 8,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Cà chua', amount: '2 quả', matchKeywords: ['cà chua', 'tomato'] },
      {
        name: 'Rau cải xanh',
        amount: '1/2 túi',
        matchKeywords: ['rau cải', 'cải xanh', 'rau'],
      },
    ],
    steps: [
      'Rửa sạch rau xanh và cà chua với nước muối loãng, để thật ráo.',
      'Cắt cà chua thành lát tròn vừa ăn, rau cắt khúc ngắn.',
      'Pha 1 thìa dầu ô liu, 1 thìa giấm táo, chút đường và muối rồi trộn đều trước khi ăn.',
    ],
    tags: ['Không cần bếp', 'Tươi mát'],
  },
];

export const SCAN_SAMPLES: ScanSample[] = [
  {
    id: 'scan-tomato',
    label: 'Cà chua tươi',
    detectedName: 'Cà chua',
    confidence: 96,
    category: 'Rau củ',
    quantity: 4,
    unit: 'quả',
    suggestedDays: 4,
    priceVND: 20000,
    imageUrl:
      'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'scan-avocado',
    label: 'Quả bơ',
    detectedName: 'Quả bơ sáp',
    confidence: 94,
    category: 'Trái cây',
    quantity: 2,
    unit: 'quả',
    suggestedDays: 3,
    priceVND: 38000,
    imageUrl:
      'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'scan-chicken',
    label: 'Ức gà',
    detectedName: 'Ức gà phi lê',
    confidence: 92,
    category: 'Thịt cá',
    quantity: 2,
    unit: 'miếng',
    suggestedDays: 2,
    priceVND: 54000,
    imageUrl:
      'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'scan-banana',
    label: 'Chuối chín',
    detectedName: 'Chuối tiêu chín',
    confidence: 95,
    category: 'Trái cây',
    quantity: 5,
    unit: 'quả',
    suggestedDays: 3,
    priceVND: 22000,
    imageUrl:
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'scan-cheese',
    label: 'Phô mai',
    detectedName: 'Phô mai lát',
    confidence: 91,
    category: 'Sữa & Chế phẩm',
    quantity: 1,
    unit: 'gói',
    suggestedDays: 7,
    priceVND: 45000,
    imageUrl:
      'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'scan-apple',
    label: 'Táo đỏ',
    detectedName: 'Táo đỏ',
    confidence: 95,
    category: 'Trái cây',
    quantity: 4,
    unit: 'quả',
    suggestedDays: 7,
    priceVND: 65000,
    imageUrl:
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'scan-salmon',
    label: 'Cá hồi',
    detectedName: 'Cá hồi phi lê',
    confidence: 90,
    category: 'Thịt cá',
    quantity: 1,
    unit: 'khay',
    suggestedDays: 2,
    priceVND: 125000,
    imageUrl:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'scan-yogurt',
    label: 'Sữa chua',
    detectedName: 'Sữa chua không đường',
    confidence: 93,
    category: 'Sữa & Chế phẩm',
    quantity: 4,
    unit: 'hũ',
    suggestedDays: 6,
    priceVND: 28000,
    imageUrl:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80',
  },
];
