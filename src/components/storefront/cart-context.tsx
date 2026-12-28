import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, getVariant, type Product, type ProductVariant } from "@/lib/products";

export type CartLine = {
  productId: string;
  variantId: string;
  quantity: number;
};

export type ResolvedCartLine = CartLine & {
  key: string;
  product: Product;
  variant: ProductVariant;
};

type CartContextValue = {
  lines: ResolvedCartLine[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addLine: (productId: string, variantId: string, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "nyc-cookie-company-cart";

export function getLineKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

export function getDeliveryFee(subtotal: number): number {
  return subtotal === 0 || subtotal >= 1499 ? 0 : 99;
}

function parseStoredLines(value: string | null): CartLine[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((candidate): CartLine[] => {
      if (!candidate || typeof candidate !== "object") return [];
      const record = candidate as Record<string, unknown>;
      const productId = record["productId"];
      const variantId = record["variantId"];
      const quantity = record["quantity"];
      if (
        typeof productId !== "string" ||
        typeof variantId !== "string" ||
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return [];
      }

      const product = getProduct(productId);
      if (!product || !getVariant(product, variantId)) return [];
      return [{ productId, variantId, quantity: Math.min(quantity, 20) }];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedLines, setStoredLines] = useState<CartLine[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setStoredLines(parseStoredLines(window.localStorage.getItem(STORAGE_KEY)));
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (hasLoaded) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedLines));
    }
  }, [hasLoaded, storedLines]);

  const lines = useMemo(
    () =>
      storedLines.flatMap((line): ResolvedCartLine[] => {
        const product = getProduct(line.productId);
        const variant = product ? getVariant(product, line.variantId) : undefined;
        if (!product || !variant) return [];
        return [{ ...line, key: getLineKey(line.productId, line.variantId), product, variant }];
      }),
    [storedLines],
  );

  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + line.variant.price * line.quantity, 0),
    [lines],
  );
  const itemCount = useMemo(() => lines.reduce((total, line) => total + line.quantity, 0), [lines]);

  function addLine(productId: string, variantId: string, quantity = 1) {
    const product = getProduct(productId);
    if (!product || !getVariant(product, variantId)) return;

    setStoredLines((current) => {
      const existing = current.find(
        (line) => line.productId === productId && line.variantId === variantId,
      );
      if (existing) {
        return current.map((line) =>
          line === existing
            ? { ...line, quantity: Math.min(20, line.quantity + quantity) }
            : line,
        );
      }
      return [...current, { productId, variantId, quantity: Math.min(20, Math.max(1, quantity)) }];
    });
    setCartOpen(true);
  }

  function updateQuantity(key: string, quantity: number) {
    if (quantity < 1) {
      removeLine(key);
      return;
    }
    setStoredLines((current) =>
      current.map((line) =>
        getLineKey(line.productId, line.variantId) === key
          ? { ...line, quantity: Math.min(20, quantity) }
          : line,
      ),
    );
  }

  function removeLine(key: string) {
    setStoredLines((current) =>
      current.filter((line) => getLineKey(line.productId, line.variantId) !== key),
    );
  }

  const value: CartContextValue = {
    lines,
    itemCount,
    subtotal,
    deliveryFee: getDeliveryFee(subtotal),
    isCartOpen,
    setCartOpen,
    addLine,
    updateQuantity,
    removeLine,
    clearCart: () => setStoredLines([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
