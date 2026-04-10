/**
 * Stock threshold for "low stock" warnings
 *
 * Đây là mức cảnh báo "hàng sắp hết" cho sản phẩm.
 * Khi số lượng sản phẩm nhỏ hơn hoặc bằng giá trị này,giao diện có thể hiển thị cảnh báo low stock (ví dụ: màu đỏ, icon).
 */
export const LOW_STOCK_THRESHOLD = 5;

/**
 * Kiểm tra xem sản phẩm có được coi là "low stock" hay không
 *
 * @param stock - Số lượng hiện tại của sản phẩm
 * @returns true nếu sản phẩm còn hàng (stock > 0) nhưng nhỏ hơn hoặc bằng ngưỡng LOW_STOCK_THRESHOLD
 *
 * Logic:
 * - Nếu stock = 0 -> không phải low stock, sẽ coi là out of stock
 * - Nếu stock > LOW_STOCK_THRESHOLD -> bình thường, không cần cảnh báo
 * - Nếu 0 < stock <= LOW_STOCK_THRESHOLD -> low stock, cần cảnh báo
 */
export const isLowStock = (stock: number): boolean =>
  stock > 0 && stock <= LOW_STOCK_THRESHOLD;

/**
 * Kiểm tra xem sản phẩm có "hết hàng" hay không
 *
 * @param stock - Số lượng hiện tại của sản phẩm
 * @returns true nếu stock = 0 hoặc âm
 *
 * Lưu ý: Nếu stock âm, vẫn coi là out of stock. Điều này giúp xử lý các trường hợp dữ liệu bị âm do lỗi hệ thống.
 */
export const isOutOfStock = (stock: number): boolean => stock <= 0;

/**
 * Lấy trạng thái tồn kho của sản phẩm phục vụ hiển thị
 *
 * @param stock - Số lượng hiện tại của sản phẩm (có thể null/undefined)
 * @returns
 *  - "out_of_stock": hết hàng
 *  - "low_stock": còn ít hàng
 *  - "in_stock": còn hàng đầy đủ
 *  - "unknown": stock null hoặc undefined
 *
 * Logic:
 * 1. Nếu stock null/undefined -> unknown
 * 2. Nếu stock <= 0 -> out_of_stock
 * 3. Nếu stock <= LOW_STOCK_THRESHOLD -> low_stock
 * 4. Ngược lại -> in_stock
 */
export const getStockStatus = (
  stock: number | null | undefined,
): "out_of_stock" | "low_stock" | "in_stock" | "unknown" => {
  if (stock === null || stock === undefined) return "unknown";
  if (stock <= 0) return "out_of_stock";
  if (stock <= LOW_STOCK_THRESHOLD) return "low_stock";
  return "in_stock";
};

/**
 *  đọc về tình trạng tồn kho
 *
 * @param stock - Số lượng hiện tại của sản phẩm (có thể null/undefined)
 * @returns Chuỗi mô tả trạng thái tồn kho, có thể hiển thị trên UI
 *
 * Ví dụ:
 *  - OUT OF STOCK - Currently unavailable
 *  - LOW STOCK - Only 3 left
 *  - In stock (10 available)
 *  - Stock status unknown
 */
export const getStockMessage = (stock: number | null | undefined): string => {
  const status = getStockStatus(stock);
  switch (status) {
    case "out_of_stock":
      return "OUT OF STOCK - Currently unavailable";
    case "low_stock":
      return `LOW STOCK - Only ${stock} left`;
    case "in_stock":
      return `In stock (${stock} available)`;
    default:
      return "Stock status unknown";
  }
};
