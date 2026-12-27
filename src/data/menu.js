// Matches 1UP's printed menu. All prices include VAT.
import blackSmall from "../assets/menu/black-coffee-small.webp";
import blackLarge from "../assets/menu/black-coffee-large.webp";
import coffeeBox from "../assets/menu/coffee-box.webp";
import cookie from "../assets/menu/cookie.webp";
import crunchy from "../assets/menu/crunchy-chocolate.webp";
import chocPudding from "../assets/menu/choc-pudding.webp";
import frenchToast from "../assets/menu/french-toast.webp";
import crunchyBox from "../assets/menu/crunchy-box.webp";

export const categories = [
  { id: "coffee", ar: "القهوة", en: "Coffee" },
  { id: "cold", ar: "بارد", en: "Cold" },
  { id: "sweets", ar: "الحلى", en: "Sweets" },
  { id: "beans", ar: "محاصيل البن", en: "Coffee Crops" },
];

const hotCold = { ar: "حار أو بارد", en: "Hot or cold" };
const beans = { ar: "250 جرام", en: "250 g" };

export const items = [
  { id: "black-small", category: "coffee", name: { ar: "قهوة سوداء، صغير", en: "Black Coffee, Small" }, desc: hotCold, cal: 2, price: 4.9, img: blackSmall },
  { id: "black-big", category: "coffee", name: { ar: "قهوة سوداء، كبير", en: "Black Coffee, Big" }, desc: hotCold, cal: 3, price: 6.9, img: blackLarge },
  { id: "coffee-box", category: "coffee", name: { ar: "جيك قهوة", en: "Coffee Box" }, desc: { ar: "2 لتر", en: "2 liters" }, price: 74, img: coffeeBox },

  { id: "hibiscus-small", category: "cold", name: { ar: "كركديه صغير", en: "Small Cold Hibiscus" }, cal: 4, price: 11.9 },
  { id: "hibiscus-big", category: "cold", name: { ar: "كركديه كبير", en: "Big Cold Hibiscus" }, cal: 7, price: 12.9 },
  { id: "iced-tea", category: "cold", name: { ar: "آيس تي", en: "Cold Tea" }, cal: 12.9, price: 12.9 },
  { id: "mojito", category: "cold", name: { ar: "موهيتو", en: "Mojito" }, cal: 38, price: 12.9 },
  { id: "matcha-frappuccino", category: "cold", name: { ar: "فرابتشينو ماتشا", en: "Matcha Frappuccino" }, cal: 320, price: 13.9 },

  { id: "cookie", category: "sweets", name: { ar: "كوكيز", en: "Cookie" }, cal: 501, price: 9.9, img: cookie },
  { id: "crunchy", category: "sweets", name: { ar: "كرانشي شوكولاتة", en: "Crunchy Chocolate" }, cal: 79, price: 13.99, img: crunchy },
  { id: "pudding", category: "sweets", name: { ar: "بودينق الشوكولاتة", en: "Chocolate Pudding" }, cal: 119, price: 11.99, img: chocPudding },
  { id: "french-toast", category: "sweets", name: { ar: "فرنش توست", en: "French Toast" }, cal: 640, price: 15.99, img: frenchToast },
  { id: "crunchy-box", category: "sweets", name: { ar: "بوكس كرانشي", en: "Crunchy Box" }, desc: { ar: "30 قطعة", en: "30 pieces" }, price: 93, img: crunchyBox },

  { id: "ethiopian", category: "beans", name: { ar: "إثيوبي", en: "Ethiopian" }, desc: beans, cal: 100, price: 39 },
  { id: "colombian", category: "beans", name: { ar: "كولومبي", en: "Colombian" }, desc: beans, cal: 100, price: 38 },
  { id: "brazilian", category: "beans", name: { ar: "البرازيل", en: "Brazil" }, desc: beans, cal: 100, price: 37 },
];
