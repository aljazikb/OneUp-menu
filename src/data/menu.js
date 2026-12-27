import cookie from "../assets/menu/cookie.webp";
import chocPudding from "../assets/menu/choc-pudding.webp";
import frenchToast from "../assets/menu/french-toast.webp";
import blackLarge from "../assets/menu/black-coffee-large.webp";
import blackSmall from "../assets/menu/black-coffee-small.webp";
import crunchy from "../assets/menu/crunchy-chocolate.webp";
import strawberryMatcha from "../assets/menu/strawberry-matcha.webp";
import blueberryMatcha from "../assets/menu/blueberry-matcha.webp";
import latte from "../assets/menu/latte.webp";
import icedChocolate from "../assets/menu/iced-chocolate.webp";
import caramelMochato from "../assets/menu/caramel-mochato.webp";

export const categories = [
  { id: "coffee", ar: "القهوة", en: "Coffee", icon: "☕" },
  { id: "drinks", ar: "المشروبات", en: "Drinks", icon: "🥤" },
  { id: "desserts", ar: "الحلويات", en: "Desserts", icon: "🍪" },
];

export const items = [
  {
    id: 4,
    category: "coffee",
    name: { ar: "قهوة سوداء، كبير", en: "Black Coffee, Large" },
    desc: { ar: "من محمصتنا، تُقدَّم حارة أو باردة", en: "From our roastery, served hot or iced" },
    cal: 3,
    price: 6.9,
    img: blackLarge,
  },
  {
    id: 5,
    category: "coffee",
    name: { ar: "قهوة سوداء، صغير", en: "Black Coffee, Small" },
    desc: { ar: "من محمصتنا، تُقدَّم حارة أو باردة", en: "From our roastery, served hot or iced" },
    cal: 2,
    price: 4.9,
    img: blackSmall,
  },
  {
    id: 9,
    category: "coffee",
    name: { ar: "لاتيه", en: "Latte" },
    desc: { ar: "إسبريسو مع حليب ناعم", en: "Espresso with smooth milk" },
    cal: 70,
    price: 13.99,
    img: latte,
  },
  {
    id: 11,
    category: "coffee",
    name: { ar: "كراميل موكاتو", en: "Caramel Mochato" },
    desc: { ar: "إسبريسو وحليب مع صوص الكراميل", en: "Espresso and milk with caramel sauce" },
    cal: 70,
    price: 16.99,
    img: caramelMochato,
  },
  {
    id: 7,
    category: "drinks",
    name: { ar: "ماتشا فراولة", en: "Strawberry Matcha" },
    desc: { ar: "ماتشا وحليب فوق طبقة فراولة", en: "Matcha and milk over a strawberry layer" },
    cal: 70,
    price: 24.99,
    img: strawberryMatcha,
  },
  {
    id: 8,
    category: "drinks",
    name: { ar: "ماتشا توت", en: "Blueberry Matcha" },
    desc: { ar: "ماتشا وحليب فوق طبقة توت أزرق", en: "Matcha and milk over a blueberry layer" },
    cal: 70,
    price: 24.99,
    img: blueberryMatcha,
  },
  {
    id: 10,
    category: "drinks",
    name: { ar: "آيس تشوكلت", en: "Iced Chocolate" },
    desc: { ar: "شوكولاتة باردة مع الحليب والثلج", en: "Cold chocolate with milk and ice" },
    cal: 70,
    price: 13.99,
    img: icedChocolate,
  },
  {
    id: 1,
    category: "desserts",
    name: { ar: "كوكيز", en: "Cookie" },
    desc: { ar: "كوكيز بقطع الشوكولاتة، طري من الداخل", en: "Chocolate chip cookie, soft inside" },
    cal: 501,
    price: 9.9,
    img: cookie,
  },
  {
    id: 2,
    category: "desserts",
    name: { ar: "بودينق الشوكولاتة", en: "Chocolate Pudding" },
    desc: { ar: "بودينق غني بصوص الشوكولاتة", en: "Rich pudding with chocolate sauce" },
    cal: 119,
    price: 11.99,
    img: chocPudding,
  },
  {
    id: 3,
    category: "desserts",
    name: { ar: "فرنش توست", en: "French Toast" },
    desc: { ar: "توست محمّر بصوص الشوكولاتة", en: "Golden toast with chocolate sauce" },
    cal: 640,
    price: 15.99,
    img: frenchToast,
  },
  {
    id: 6,
    category: "desserts",
    name: { ar: "كرانشي شوكولاتة", en: "Crunchy Chocolate" },
    desc: { ar: "شوكولاتة مقرمشة بحشوة الكراميل", en: "Crunchy chocolate with caramel filling" },
    cal: 70,
    price: 13.99,
    img: crunchy,
  },
];
