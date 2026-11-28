import { createContext, useContext, useReducer, useEffect, useMemo, useState } from 'react';
import { paymentConfig } from '../config/payment';

const CartContext = createContext();

const STORAGE_KEY = 'bramso_cart_v1';

function loadCart() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const {
        product,
        quantity = 1,
        selectedSize = null,
        selectedBaseSauce = null,
        selectedSauces = [],
        selectedAddons = [],
      } = action.payload;

      // Calculate unit price: size price (or product price) + sauces + addons
      const basePrice = selectedSize ? selectedSize.price : (product.price || 0);
      const saucesTotal = selectedSauces.reduce((acc, s) => acc + (s.price || 0), 0);
      const addonsTotal = selectedAddons.reduce((acc, a) => acc + (a.price || 0), 0);
      const unitPrice = basePrice + saucesTotal + addonsTotal;

      // Unique hash for same product with exact options
      const sizeId = selectedSize ? selectedSize.id : 'default';
      const baseSauceId = selectedBaseSauce ? selectedBaseSauce.id : 'none';
      const saucesIds = selectedSauces.map((s) => s.id).sort().join(',');
      const addonsIds = selectedAddons.map((a) => a.id).sort().join(',');
      const optionKey = `${product.id}_${sizeId}_base:[${baseSauceId}]_sauces:[${saucesIds}]_addons:[${addonsIds}]`;

      const existingIndex = state.findIndex((item) => item.optionKey === optionKey);

      if (existingIndex >= 0) {
        const updated = [...state];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...state,
        {
          cartItemId: `${product.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          optionKey,
          id: product.id,
          nameAr: product.nameAr,
          nameEn: product.nameEn,
          image: product.images?.[0] || '',
          unitPrice,
          pieces: selectedSize?.pieces || product.pieces,
          selectedSize,
          selectedBaseSauce,
          selectedSauces,
          selectedAddons,
          quantity,
        },
      ];
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.cartItemId !== action.payload);

    case 'UPDATE_QUANTITY': {
      const { cartItemId, quantity } = action.payload;
      if (quantity <= 0) {
        return state.filter((item) => item.cartItemId !== cartItemId);
      }
      return state.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item,
      );
    }

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, null, loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = (payload) => {
    dispatch({ type: 'ADD_ITEM', payload });
  };

  const removeItem = (cartItemId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: cartItemId });
  };

  const updateQuantity = (cartItemId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { cartItemId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const cartTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items],
  );

  const depositAmount = useMemo(
    () => Math.round(cartTotal * (paymentConfig.depositPercentage || 0.5)),
    [cartTotal],
  );

  const remainingAmount = useMemo(
    () => cartTotal - depositAmount,
    [cartTotal, depositAmount],
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      cartTotal,
      depositAmount,
      remainingAmount,
      itemCount,
      isCartOpen,
      setIsCartOpen,
      openCart,
      closeCart,
      toggleCart,
    }),
    [items, cartTotal, depositAmount, remainingAmount, itemCount, isCartOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
