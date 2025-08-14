
export type Car = {
  id: string;
  name: string;
  price: number; // BRL cents
  image: string;
  specs?: string[];
};

export const cars: Car[] = [
  { id: "car-gtx", name: "GTX Veloz", price: 1999000, image: "/images/cars/car1.jpg", specs: ["V8", "AWD", "Tunável"] },
  { id: "car-street", name: "Street XR", price: 1499000, image: "/images/cars/car2.jpg", specs: ["I6 Turbo", "RWD", "Susp. esportiva"] },
  { id: "car-compact", name: "Compact RS", price: 899000, image: "/images/cars/car3.jpg", specs: ["I4 Turbo", "Econômico", "Ótimo para iniciantes"] },
];
