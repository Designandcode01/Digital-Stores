// store/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: CartItem) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        if (!product || !product.id) {
          console.error('Invalid product passed to addItem:', product);
          return;
        }
        
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id);
          
          if (existingItem) {
            // Update quantity if item exists
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + (product.quantity || 1) }
                  : item
              ),
            };
          } else {
            // Add new item with quantity defaulting to 1
            return {
              items: [...state.items, { ...product, quantity: product.quantity || 1 }],
            };
          }
        });
      },
      
      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },
      
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }));
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage', // unique name for localStorage
    }
  )
);






// // store/cartStore.ts
// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';
// import { CartItem, Product } from '@/types';

// interface CartStore {
//   items: CartItem[];
//   addItem: (product: Product) => void;
//   removeItem: (productId: number) => void;
//   updateQuantity: (productId: number, quantity: number) => void;
//   clearCart: () => void;
//   getTotalPrice: () => number;
//   getTotalItems: () => number;
// }

// export const useCartStore = create<CartStore>()(
//   persist(
//     (set, get) => ({
//       items: [],
      
//       addItem: (product: Product) => {
//         const { items } = get();
//         const existingItem = items.find(item => item.product.id === product.id);
        
//         if (existingItem) {
//           set({
//             items: items.map(item =>
//               item.product.id === product.id
//                 ? { ...item, quantity: item.quantity + 1 }
//                 : item
//             )
//           });
//         } else {
//           set({ items: [...items, { product, quantity: 1 }] });
//         }
//       },
      
//       removeItem: (productId: number) => {
//         set({ items: get().items.filter(item => item.product.id !== productId) });
//       },
      
//       updateQuantity: (productId: number, quantity: number) => {
//         if (quantity <= 0) {
//           get().removeItem(productId);
//           return;
//         }
//         set({
//           items: get().items.map(item =>
//             item.product.id === productId ? { ...item, quantity } : item
//           )
//         });
//       },
      
//       clearCart: () => set({ items: [] }),
      
//       getTotalPrice: () => {
//         return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
//       },
      
//       getTotalItems: () => {
//         return get().items.reduce((total, item) => total + item.quantity, 0);
//       }
//     }),
//     {
//       name: 'cart-storage',
//     }
//   )
// );