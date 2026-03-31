import ProductList from "@/components/ProductList";
import { Product } from "@/types/product";

const products: Product[] = [
  { id: 1, name: "Игровая мышь", price: 4500, description: "Оптический сенсор 16000 DPI", category: "Периферия", inStock: true },
  { id: 2, name: "Механическая клавиатура", price: 8900, description: "Переключатели Cherry MX Red", category: "Периферия", inStock: true },
  { id: 3, name: "Монитор 27\"", price: 24500, description: "IPS, 144Hz, 1ms", category: "Мониторы", inStock: true },
  { id: 4, name: "Наушники с микрофоном", price: 6200, description: "Объемный звук 7.1", category: "Аудио", inStock: false },
  { id: 5, name: "Коврик для мыши XL", price: 1500, description: "Тканевая поверхность speed-типа", category: "Периферия", inStock: true },
  { id: 6, name: "Веб-камера 4K", price: 12000, description: "Автофокус и встроенный микрофон", category: "Аксессуары", inStock: true },
  { id: 7, name: "Игровое кресло", price: 19900, description: "Экокожа, 4D подлокотники", category: "Мебель", inStock: true },
  { id: 8, name: "Видеокарта RTX 4060", price: 38000, description: "8GB GDDR6, трассировка лучей", category: "Компоненты", inStock: false },
  { id: 9, name: "Процессор i5-13400", price: 21000, description: "10 ядер, до 4.6 ГГц", category: "Компоненты", inStock: true },
  { id: 10, name: "Оперативная память 16GB", price: 5500, description: "DDR4 3200MHz (2x8GB)", category: "Компоненты", inStock: true },
  { id: 11, name: "Внешний SSD 1TB", price: 9200, description: "USB 3.2 Gen 2, до 1050 МБ/с", category: "Хранение данных", inStock: true },
  { id: 12, name: "Микрофон стримерский", price: 7800, description: "Кардиоидный, RGB подсветка", category: "Аудио", inStock: true },
  { id: 13, name: "Wi-Fi Роутер AX3000", price: 6700, description: "Wi-Fi 6, 4 антенны", category: "Сеть", inStock: true },
  { id: 14, name: "Блок питания 750W", price: 8300, description: "80 Plus Gold, модульный", category: "Компоненты", inStock: true },
  { id: 15, name: "Корпус Mid-Tower", price: 5400, description: "Закаленное стекло, 3 вентилятора", category: "Компоненты", inStock: false }
];


export default function Home() {
  return (
    <main className="container mx-auto py-10 px-4">
      <h1 className="text-4xl font-extrabold mb-10 text-center">Каталог товаров</h1>

      {/* ПЕРЕДАЕМ ДАННЫЕ ИЗ СЕРВЕРА КЛИЕНТУ */}
      <ProductList items={products} />
    </main>
  );
}
