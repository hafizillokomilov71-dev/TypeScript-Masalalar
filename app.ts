// # TypeScript — 14 ta Topshiriq

// ---

// ## 1. Ixtiyoriy Maydon

// `Profile` interfeysini yarat: `username: string`, `bio: string`, `avatarUrl?: string`. `avatarUrl` ixtiyoriy bo'lsin. Agar `avatarUrl` berilmagan bo'lsa `"default.png"` qaytaradigan `getAvatar` funksiyasini yoz.

interface Profile {
  username: string;
  bio: string;
  avatarUrl?: string;
}

function getAvatar(profile: Profile): string {
  return profile.avatarUrl ?? "default.png";
}

console.log(getAvatar({ username: "ali", bio: "developer" }));

// ---

// ## 2. Faqat O'qish

// `Config` interfeysini yarat: `readonly host: string`, `readonly port: number`. Obyekt yaratgandan keyin `host` ni o'zgartirishga urinib ko'r — TypeScript xato berishi kerak.

interface Config {
  readonly host: string;
  readonly port: number;
}

const config: Config = {
  host: "localhost",
  port: 3000,
};

// config.host = "example.com"; // ❌ TypeScript xato beradi

// ---

// ## 3. Union Type

// `Status` turini yarat: `"pending" | "active" | "inactive"`. Shu turni qabul qilib o'zbekcha ma'no qaytaradigan `getStatusText` funksiyasini yoz.

type Status = "pending" | "active" | "inactive";

function getStatusText(status: Status): string {
  if (status === "pending") return "Kutilmoqda";
  if (status === "active") return "Faol";
  if (status === "inactive") return "Nofaol";
  return "";
}

console.log(getStatusText("active"));

// ---

// ## 4. Tuple

// Ism va yoshni `[string, number]` tuple sifatida qaytaradigan `getUserInfo` funksiyasini yoz.

function getUserInfo(): [string, number] {
  return ["Ali Karimov", 25];
}

const [namee, age] = getUserInfo();
console.log(namee, age);

// ---

// ## 5. Enum — Kunlar

// `Day` enum ini yarat: `Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday`. Ish kuni yoki dam olish kunini aniqlaydigan `isWeekend(day: Day)` funksiyasini yoz.

enum Day {
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday,
}

function isWeekend(day: Day): boolean {
  return day === Day.Saturday || day === Day.Sunday;
}

console.log(isWeekend(Day.Saturday)); // true

// ---

// ## 6. Generic Funksiya

// `getFirst<T>(arr: T[]): T | null` funksiyasini yoz — massivning birinchi elementini qaytarsin, bo'sh massiv bo'lsa `null` qaytarsin.

function getFirst<T>(arr: T[]): T | null {
  return arr.length > 0 ? arr[0] : null;
}

console.log(getFirst([10, 20, 30]));
console.log(getFirst([]));

// ---

// ## 7. Partial — Yangilash

// `User` interfeysini yarat: `name`, `email`, `age`. `updateUser` funksiyasini yoz — u mavjud userni `Partial<User>` bilan yangilaydi.

interface User {
  name: string;
  email: string;
  age: number;
}

function updateUser(user: User, updates: Partial<User>): User {
  return { ...user, ...updates };
}

const user = { name: "Ali", email: "ali@mail.com", age: 22 };

console.log(updateUser(user, { age: 23 }));

// ---

// ## 8. Record

// `Record<string, number>` tipidagi `wordCount` funksiyasini yoz — berilgan massivdagi har bir so'z necha marta uchrashini sanaydi.

function wordCount(words: string[]): Record<string, number> {
  const result: Record<string, number> = {};

  words.forEach((word) => {
    result[word] = (result[word] || 0) + 1;
  });

  return result;
}

console.log(wordCount(["ali", "vali", "ali", "ali"]));

// ---

// ## 9. Generic Klass
// ❌ SKIPPED

// ---

// ## 10. Kengaytirilgan Interfeys

// `Animal` interfeysini yarat: `name: string`, `sound: string`. `Pet` interfeysi `Animal` ni kengaytirsin va `owner: string` qo'shsin. `describePet` funksiyasini yoz.

interface Animal {
  name: string;
  sound: string;
}

interface Pet extends Animal {
  owner: string;
}

function describePet(pet: Pet): string {
  return `${pet.owner}ning ${pet.name} isimli uy hayvoni bor, u ${pet.sound} deydi`;
}

console.log(describePet({ name: "Mitti", sound: "miyov", owner: "Aziz" }));

// ---

// ## 11. Intersection Type
// ❌ SKIPPED

// ---

// ## 12. Utility — Pick

// `Product` interfeysini yarat: `id`, `name`, `price`, `description`, `category`. `Pick` yordamida faqat `name` va `price` ni o'z ichiga olgan `ProductPreview` turini yarat.

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
}

type ProductPreview = Pick<Product, "name" | "price">;

const preview: ProductPreview = {
  name: "Kitob",
  price: 25000,
};

// ---

// ## 13. Omit

// Yuqoridagi `Product` interfeysidan `Omit` yordamida `id` ni olib tashlab `NewProduct` turini yarat. Yangi mahsulot qo'shadigan `createProduct` funksiyasini yoz — u `id` ni avtomatik qo'shsin.

type NewProduct = Omit<Product, "id">;

let idCounter = 1;

function createProduct(product: NewProduct): Product {
  return {
    id: idCounter++,
    ...product,
  };
}

console.log(
  createProduct({
    name: "Daftar",
    price: 5000,
    description: "...",
    category: "Kantselyariya",
  }),
);

// ---

// ## 14. Type Guard
// ❌ SKIPPED
