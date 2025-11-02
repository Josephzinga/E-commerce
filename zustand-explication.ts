

// useCartStore.ts - Zustand store optimisé pour un panier (cart) avec persist optionnel, hydration SSR-safe et commentaires détaillés

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "./sanity.types";

// Représentation d'un item de panier
export interface CartItem {
  product: Product;
  quantity: number;
}

// API du store exposée
export interface CartState {
  items: CartItem[];

  // ACTIONS MUTATIVES
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void; // retire 1 unité
  deleteCartProduct: (productId: string) => void; // supprime complètement
  setQuantity: (productId: string, qty: number) => void; // fixe la quantité
  resetCart: () => void; // vide le panier

  // Hydrate depuis un état externe (utile pour SSR: initial state venant du serveur)
  hydrateItems: (items: CartItem[]) => void;

  // READ-ONLY / CALCULS
  getTotalPrice: () => number; // total sans remise
  getSubtotalPrice: () => number; // total avec remises
  getItemCount: (productId: string) => number;
  getItems: () => CartItem[];
}

// utilitaire: convertir à entier >= 0
const clampToInteger = (n: number) => Math.max(0, Math.floor(n));

// Factory qui crée un store Zustand.
// - persistOption: si true, on enveloppe le store avec persist (localStorage)
// - preloadedItems: permet d'initialiser le store avec des items (utile pour les tests ou l'hydratation côté client)
export const createCartStore = (options?: {
  persistOption?: boolean;
  preloadedItems?: CartItem[];
}) => {
  // initialiser le state & actions
  const initializer = (set: any, get: any): CartState => ({
    // état initial (vide ou préchargé)
    items: options?.preloadedItems ?? [],

    // Ajouter un produit (ou incrémenter si déjà présent)
    addItem: (product: Product, qty = 1) =>
      set((state: CartState) => {
        const quantityToAdd = clampToInteger(qty);
        const existing = state.items.find((i) => i.product._id === product._id);
        if (existing) {
          return {
            items: state.items.map((i) =>
              i.product._id === product._id ? { ...i, quantity: i.quantity + quantityToAdd } : i
            ),
          };
        }
        return { items: [...state.items, { product, quantity: quantityToAdd }] };
      }),

    // Retirer une unité d'un produit (supprime l'item si la quantité tombe à 0)
    removeItem: (productId: string) =>
      set((state: CartState) => ({
        items: state.items
          .map((it) => (it.product._id === productId ? { ...it, quantity: it.quantity - 1 } : it))
          .filter((it) => it.quantity > 0),
      })),

    // Supprime complètement un produit
    deleteCartProduct: (productId: string) =>
      set((state: CartState) => ({ items: state.items.filter((it) => it.product._id !== productId) })),

    // Fixe la quantité d'un produit. Si qty <= 0, on supprime l'item
    setQuantity: (productId: string, qty: number) =>
      set((state: CartState) => {
        const normalized = clampToInteger(qty);
        if (normalized === 0) {
          return { items: state.items.filter((it) => it.product._id !== productId) };
        }
        return {
          items: state.items.map((it) => (it.product._id === productId ? { ...it, quantity: normalized } : it)),
        };
      }),

    // Vide le panier
    resetCart: () => set({ items: [] }),

    // Hydrate depuis un payload externe (ex : props reçues d'un server component)
    hydrateItems: (items: CartItem[]) => set({ items: items ?? [] }),

    // Calcul du prix total (sans remise)
    getTotalPrice: () => get().items.reduce((acc: number, item: CartItem) => acc + (item.product.price ?? 0) * item.quantity, 0),

    // Calcul du prix total avec remise (discount en pourcentage sur chaque produit)
    getSubtotalPrice: () =>
      get().items.reduce((acc: number, item: CartItem) => {
        const price = item.product.price ?? 0;
        const discountPercent = item.product.discount ?? 0;
        const discountAmount = (discountPercent * price) / 100;
        const discountedPrice = price - discountAmount; // IMPORTANT: on soustrait la remise
        return acc + discountedPrice * item.quantity;
      }, 0),

    // Nombre d'unités d'un produit
    getItemCount: (productId: string) => {
      const it = get().items.find((i: CartItem) => i.product._id === productId);
      return it ? it.quantity : 0;
    },

    // Retourne le tableau d'items (lecture seule)
    getItems: () => get().items,
  });

  // Si l'utilisateur demande la persistance, on enveloppe avec persist.
  // ATTENTION: persist utilise localStorage — uniquement disponible côté client.
  if (options?.persistOption && typeof window !== "undefined") {
    return create(persist(initializer as any, { name: "cart-store", partialize: (s) => ({ items: s.items }) }));
  }

  // Sinon on retourne un store simple (utile côté serveur / tests)
  return create(initializer as any);
};

// Export par défaut: on crée le store client-side avec persist si possible.
// Lors du SSR (module importé côté serveur) `typeof window === 'undefined'` sera vrai => persist non utilisé.
const useCartStore = createCartStore({ persistOption: typeof window !== "undefined" });

export default useCartStore;


/*
  -------------------------
  Tests unitaires (Jest)
  -------------------------

  Exemple de fichier de test : tests/useCartStore.test.ts
  - Ces tests utilisent la factory createCartStore() sans persist pour rester purement Node-friendly.
  - Ils créent un store isolé par test pour éviter la fuite d'état entre tests.

  npm packages nécessaires pour les tests:
    - jest
    - ts-jest (si tu utilises TypeScript)
    - @types/jest

  Exemple de configuration minimale (jest.config.js):
    module.exports = {
      preset: 'ts-jest',
      testEnvironment: 'node',
    };

  tests/useCartStore.test.ts
*/

/*
import { createCartStore } from '../path/to/useCartStore';

describe('useCartStore (factory) - unit tests', () => {
  const sampleProduct = (overrides = {}) => ({
    _id: 'p1',
    title: 'Produit 1',
    price: 100,
    discount: 10, // 10%
    ...overrides,
  });

  test('addItem should add new item and increase quantity when called twice', () => {
    const store = createCartStore(); // non-persisted
    // état initial
    expect(store.getState().getItems()).toHaveLength(0);

    // ajouter 1
    store.getState().addItem(sampleProduct());
    expect(store.getState().getItemCount('p1')).toBe(1);

    // ajouter encore
    store.getState().addItem(sampleProduct());
    expect(store.getState().getItemCount('p1')).toBe(2);
  });

  test('removeItem should decrement quantity and remove when reaches zero', () => {
    const store = createCartStore({ preloadedItems: [{ product: sampleProduct(), quantity: 2 }] });
    expect(store.getState().getItemCount('p1')).toBe(2);

    store.getState().removeItem('p1');
    expect(store.getState().getItemCount('p1')).toBe(1);

    store.getState().removeItem('p1');
    expect(store.getState().getItemCount('p1')).toBe(0);
  });

  test('getSubtotalPrice should apply discount correctly', () => {
    const prod = sampleProduct({ _id: 'p1', price: 200, discount: 25 }); // 25% off -> 150
    const store = createCartStore({ preloadedItems: [{ product: prod, quantity: 3 }] });

    const subtotal = store.getState().getSubtotalPrice();
    // discounted price = 200 - 50 = 150
    expect(subtotal).toBe(150 * 3);
  });
});
*/


/*
  -------------------------
  SSR / Next.js adaptation (explanations & examples)
  -------------------------

  Contexte important :
  - Les Server Components de Next.js (app directory) s'exécutent côté serveur et NE PEUVENT PAS utiliser de hooks React ou accéder à localStorage.
  - Le middleware persist de Zustand utilise localStorage, donc il ne doit pas être activé côté serveur.

  Stratégies possibles selon ton besoin :

  1) "Client-only" cart (simple, recommandé pour la plupart des cas)
     - Utiliser le store côté client (composants marqués 'use client') : le store sera persisté automatiquement dans le navigateur.
     - Si un composant serveur a besoin d'afficher des infos du panier (ex: nombre d'items dans header SSR), découper :
         a) Le server component lit le panier depuis une source serveur (cookie signée, base de données) et le rend.
         b) Il passe l'état initial au client via props (JSON) pour hydrater le store côté client.

  Exemple :

  // app/layout.server.tsx (ou page.server.tsx) - côté serveur
  import { cookies } from 'next/headers'; // Next 13+ app router
  import CartClient from './CartClient'; // composant client

  export default function LayoutServer({ children }) {
    const cartCookie = cookies().get('cart');
    const initialCart = cartCookie ? JSON.parse(cartCookie.value) : { items: [] };

    return (
      <html>
        <body>
          {/* on passe initialCart en prop au composant client */}
          <CartClient initialCart={initialCart} />
          {children}
        </body>
      </html>
    );
  }

  // components/CartClient.tsx ("use client")
  'use client';
  import { useEffect } from 'react';
  import useCartStore, { createCartStore } from '@/stores/useCartStore';

  export default function CartClient({ initialCart }: { initialCart: { items: any[] } }) {
    // hydrate le store client avec les items fournis par le serveur
    useEffect(() => {
      if (initialCart?.items) {
        // on utilise la méthode d'hydratation exposée par le store
        useCartStore.getState().hydrateItems(initialCart.items);
      }
    }, [initialCart]);

    // rendu du panier
    const items = useCartStore((s) => s.getItems());
    return <div>Items: {items.length}</div>;
  }

  Remarques :
  - Pour la sécurité, ne stocke pas d'informations sensibles côté client (prix modifiables, etc.). Si nécessaire, valider le panier côté serveur avant le paiement.
  - Pour lire le cookie côté serveur et mettre à jour le cookie (après action côté client), tu peux appeler une API route pour synchroniser l'état.

  2) "Universal" store avec hydratation complète (pattern advanced)
     - Créer le store côté serveur par requête (via createCartStore({ preloadedItems })) — utile pour rendu initial isolé.
     - Sérialiser l'état et l'embarquer dans le HTML (ou cookie), puis hydrater le store client avec hydrateItems.

  3) Alternative recommandée pour production : stocker le panier côté serveur (DB ou cache) ou dans cookie signée.
     - Avantage : sécurisé, pas de divergence entre client/serveur, permet checkout server-side.

  Conclusion :
  - Utilise la factory createCartStore() exportée pour instancier un store non persisté côté serveur (utile pour tests et SSR).
  - Hydrate le store client à l'aide de la méthode hydrateItems() exposée lorsque tu passes un état initial depuis le server component.
  - Si tu veux persister localement, laisse persistOption activé uniquement côté client (le code par défaut gère cela en testant typeof window).

*/
