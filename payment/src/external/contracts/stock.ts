export interface StockService {
  getProductById(id: string)
  updateProductQuantity(id: string, newQuantity: number)
}
