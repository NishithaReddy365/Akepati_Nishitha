// Mock product data (6 products). Keep product with title 'Soft Winter Jacket' for the special rule
const products = [
  {
    id: 'p1',
    title: 'Soft Winter Jacket',
    price: 120,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop&crop=faces',
    variants: { Color: ['Black','Grey'], Size: ['Medium','Large','XL'] }
  },
  {
    id: 'p2',
    title: 'Leather Bag',
    price: 90,
    image: 'https://images.unsplash.com/photo-1495121605193-b116b5b09a2e?q=80&w=800&auto=format&fit=crop&crop=faces',
    variants: { Color: ['Brown','Black'], Size: ['One Size'] }
  },
  {
    id: 'p3',
    title: 'Tailored Jacket',
    price: 95,
    image: 'https://images.unsplash.com/photo-1520975917356-24e4d6c6f4b6?q=80&w=800&auto=format&fit=crop&crop=faces',
    variants: { Color: ['Blue','Black'], Size: ['Small','Medium','Large'] }
  },
  {
    id: 'p4',
    title: 'Flannel Shirt',
    price: 40,
    image: 'https://images.unsplash.com/photo-1541099649103-2f8b5a37d7d8?q=80&w=800&auto=format&fit=crop&crop=faces',
    variants: { Color: ['Red','Black'], Size: ['Small','Medium','Large'] }
  },
  {
    id: 'p5',
    title: 'Denim Jacket',
    price: 58,
    image: 'https://images.unsplash.com/photo-1520975917375-9f3e7b0e3d2b?q=80&w=800&auto=format&fit=crop&crop=faces',
    variants: { Color: ['Blue'], Size: ['Small','Medium','Large'] }
  },
  {
    id: 'p6',
    title: 'Bomber Jacket',
    price: 75,
    image: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=800&auto=format&fit=crop&crop=faces',
    variants: { Color: ['Blue','Black'], Size: ['Small','Medium','Large'] }
  },
];

export default products;
