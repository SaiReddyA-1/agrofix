// Pure pricing helpers with no framework imports, so they can be unit tested directly.

// Accepts numbers, numeric strings and Prisma Decimal values (Number() reads their valueOf()).
export type MoneyLike = number | string | { valueOf(): string | number };

export function toNumber(value: MoneyLike): number {
  return typeof value === 'string' ? parseFloat(value) : Number(value);
}

export const formatPrice = (price: MoneyLike) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(toNumber(price));
};

// Sums in integer cents so 0.1 + 0.2 style float drift never reaches an order total.
export const calculateOrderTotal = (items: { price: MoneyLike; quantity: number }[]) => {
  const cents = items.reduce((total, item) => {
    return total + Math.round(toNumber(item.price) * 100) * item.quantity;
  }, 0);
  return cents / 100;
};

export const isValidPhoneNumber = (phone: string) => {
  const phoneRegex = /^\+?[\d\s-]{10,}$/;
  return phoneRegex.test(phone);
};
