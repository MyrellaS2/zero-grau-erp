/**
 * The sale's persisted profit is the official profit for a completed sale.
 * Freight is stored separately and must not be subtracted from it.
 */
export function getSaleProfit(sale: any) {
  return Number(sale?.profit || 0)
}

/**
 * Allocate the official sale profit to an individual cash receipt.
 * Receipt amount is a share of the sale total; costs and freight are not
 * recalculated here, which avoids applying them a second time.
 */
export function getReceiptProfit(sale: any, amount: number) {
  const total = Number(sale?.total || 0)
  if (total <= 0) return 0
  return getSaleProfit(sale) * (Number(amount || 0) / total)
}

/** Allocate official sale profit across product rows in detail views. */
export function getSaleItemProfit(sale: any, item: any) {
  if (item?.profit !== undefined && item?.profit !== null) {
    return Number(item.profit || 0)
  }

  const items = Array.isArray(sale?.products) ? sale.products : []
  const productsTotal = items.reduce(
    (sum: number, product: any) =>
      sum + Number(product?.total || Number(product?.salePrice || 0) * Number(product?.quantity || 0)),
    0,
  )
  const itemTotal = Number(item?.total || Number(item?.salePrice || 0) * Number(item?.quantity || 0))
  if (productsTotal <= 0) return 0
  return getSaleProfit(sale) * (itemTotal / productsTotal)
}
