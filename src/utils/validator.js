/**
 * Validasi apakah value adalah number yang valid
 */
export const isValidNumber = (value) => {
  return typeof value === "number" && !isNaN(value) && isFinite(value);
};

/**
 * Validasi apakah value adalah string yang tidak kosong
 */
export const isValidString = (value) => {
  return typeof value === "string" && value.trim().length > 0;
};

/**
 * Validasi apakah value adalah positive number (> 0)
 */
export const isPositiveNumber = (value) => {
  return isValidNumber(value) && value > 0;
};

/**
 * Validasi apakah value adalah non-negative number (>= 0)
 */
export const isNonNegativeNumber = (value) => {
  return isValidNumber(value) && value >= 0;
};

/**
 * Validasi apakah value adalah valid integer ID
 */
export const isValidId = (value) => {
  const id = parseInt(value, 10);
  return !isNaN(id) && id > 0;
};

/**
 * Validasi product data untuk create/update
 */
export const validateProductData = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.name !== undefined) {
    if (!isValidString(data.name)) {
      errors.push("name is required and must be a non-empty string");
    }
  }

  if (!isUpdate || data.category !== undefined) {
    if (!isValidString(data.category)) {
      errors.push("category is required and must be a non-empty string");
    }
  }

  if (!isUpdate || data.price !== undefined) {
    if (!isNonNegativeNumber(data.price)) {
      errors.push("price must be a number >= 0");
    }
  }

  if (!isUpdate || data.stock !== undefined) {
    if (!isNonNegativeNumber(data.stock)) {
      errors.push("stock must be a number >= 0");
    }
  }

  return errors;
};

/**
 * Validasi item transaction
 */
export const validateTransactionItem = (item, index) => {
  const errors = [];

  if (!item.product_id || !isValidId(item.product_id)) {
    errors.push(
      `Item index ${index}: product_id is required and must be a valid positive integer`,
    );
  }

  if (!isPositiveNumber(item.quantity)) {
    errors.push(
      `Item index ${index}: quantity must be a positive number (> 0)`,
    );
  }

  return errors;
};
