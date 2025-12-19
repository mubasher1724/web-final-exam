function computeFromItems(items) {
  if (!Array.isArray(items)) return 0;
  return items.reduce(
    (sum, it) => sum + (Number(it.price) || 0) * (Number(it.quantity) || 0),
    0
  );
}

module.exports = function applyDiscount(req, res, next) {
  const code = (
    (req.query && (req.query.coupon || req.query.code)) ||
    req.body.coupon ||
    req.body.couponCode ||
    ''
  ).trim();

  const baseTotal =
    typeof req.cartTotal === 'number'
      ? req.cartTotal
      : computeFromItems(req.body.items || req.cartItems || []);

  let discountAmount = 0;
  let discountedTotal = baseTotal;

  if (code && code.toUpperCase() === 'SAVE10') {
    discountAmount = +(baseTotal * 0.1).toFixed(2);
    discountedTotal = +(baseTotal - discountAmount).toFixed(2);
  }

  req.discount = {
    couponCode: code || null,
    discountAmount,
    discountedTotal,
  };

  next();
};
