import type { Product } from '@/types';

const categories = [
  'Smartphones',
  'Laptops',
  'Auriculares',
  'Tablets',
  'Smartwatches',
  'Accesorios',
  'Ofertas',
  'Electrónicos',
  'Hogar',
  'Deportes',
];

const conditions: ('new' | 'used')[] = ['new', 'used'];

const brands = [
  'Samsung',
  'Apple',
  'Dell',
  'HP',
  'Lenovo',
  'Sony',
  'LG',
  'Xiaomi',
  'Huawei',
  'Asus',
  'Acer',
  'Microsoft',
  'Razer',
  'Logitech',
  'JBL',
];

const productTypes = [
  { base: 'Smartphone', models: ['Galaxy', 'iPhone', 'Mi', 'P40', 'ZenFone'] },
  { base: 'Laptop', models: ['XPS', 'MacBook', 'ThinkPad', 'VivoBook', 'Aspire'] },
  { base: 'Auriculares', models: ['AirPods', 'WH-1000', 'WF-1000', 'TWS', 'Pro'] },
  { base: 'Tablet', models: ['iPad', 'Galaxy Tab', 'Surface', 'Mi Pad', 'Fire'] },
  { base: 'Smartwatch', models: ['Apple Watch', 'Galaxy Watch', 'Mi Band', 'Fitbit', 'Garmin'] },
  { base: 'Teclado', models: ['Mecánico RGB', 'Bluetooth', 'Gaming', 'Wireless', 'Ergonómico'] },
  { base: 'Mouse', models: ['Gaming', 'Wireless', 'Óptico', 'Inalámbrico', 'Ergonómico'] },
  { base: 'Monitor', models: ['4K Ultra HD', 'Curvo', 'Gaming', 'Ultrawide', 'LED'] },
  { base: 'Webcam', models: ['HD 1080p', '4K', 'Streaming', 'USB-C', 'Pro'] },
  { base: 'Altavoz', models: ['Bluetooth', 'Smart', 'Portátil', 'Waterproof', '360°'] },
];

const imageSeeds = [
  '1592750475338-74b7b21085ab',
  '1601972602237-8d5d3f2e6c8d',
  '1496181133206-80ce9b88a853',
  '1505740420928-5e560c06d30e',
  '1572569511254-d8f925fe2cbb',
  '1546435770-a3e426bf472b',
  '1544244015-0df4b3ffc6b0',
  '1523279709450-d1824340a467',
  '1574944986280-3dfe7d0f8f5f',
  '1498049794561-7780c35c03a4',
  '1593642633347-3b77cfa10158',
  '1572638810738-2a138fcee271',
  '1593640408192-47566518d39b',
  '1571863533956-01df88c5e5a3',
  '1560472354-e89d6682388f',
  '1580910051074-3c8a9b1a32a2',
  '1564671165263-9ba012fbf516',
  '1572635196230-2b3b3b3b3b3b',
];

const PLACEHOLDER_BASE_URL = 'https://picsum.photos';
const PLACEHOLDER_WIDTH = 600;
const PLACEHOLDER_HEIGHT = 600;

const generateMockImage = (index: number, seed: number): string => {
  const seedIndex = (index * 7 + seed * 3) % imageSeeds.length;
  const imageId = imageSeeds[seedIndex]!;
  return `${PLACEHOLDER_BASE_URL}/seed/${imageId}-${index}-${seed}/${PLACEHOLDER_WIDTH}/${PLACEHOLDER_HEIGHT}`;
};

const generateUniqueProduct = (index: number): Product => {
  const categoryIndex = index % categories.length;
  const typeIndex = index % productTypes.length;
  const brandIndex = index % brands.length;
  const modelIndex = Math.floor(index / 10) % productTypes[typeIndex]!.models.length;

  const category = categories[categoryIndex]!;
  const type = productTypes[typeIndex]!;
  const brand = brands[brandIndex]!;
  const model = type.models[modelIndex]!;
  const title = `${brand} ${type.base} ${model} ${index > 10 ? `#${index}` : ''}`.trim();

  const condition = conditions[index % 2]!;
  const basePrice = 2000 + (index % 50) * 1000 + categoryIndex * 500;
  const price = basePrice + (index % 99) + 0.99;
  const stock = 1 + (index % 50);

  const description =
    `${title}. Características avanzadas del modelo ${model} de ${brand}. ` +
    `Incluye funciones premium y especificaciones de última generación. ` +
    `Condición: ${condition === 'new' ? 'Nuevo' : 'Usado'}. Stock disponible: ${stock} unidades.`;

  return {
    id: String(index),
    title,
    description,
    price,
    condition,
    images: [
      {
        id: `img-${index}-1`,
        url: generateMockImage(index, 1),
        alt: `${title} - Vista principal`,
      },
      {
        id: `img-${index}-2`,
        url: generateMockImage(index, 2),
        alt: `${title} - Vista lateral`,
      },
    ],
    stock,
    category,
  };
};

export const mockProducts: Product[] = Array.from({ length: 100 }, (_, i) =>
  generateUniqueProduct(i + 1)
);

export const mockExclusiveOffers: Product[] = mockProducts.filter((p) => p.category === 'Ofertas');
