export type CardProduct = {
  id: string;
  slug: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  gender: string;
  isNew: boolean;
  variants: { size: string; color: string; stock: number }[];
};
