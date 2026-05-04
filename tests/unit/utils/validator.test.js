import {
  isValidNumber,
  isValidString,
  isPositiveNumber,
  isNonNegativeNumber,
  isValidId,
  validateProductData,
  validateTransactionItem,
} from "../../../src/utils/validator.js";

describe("Validator Utils", () => {
  describe("isValidNumber", () => {
    it("should return true for valid numbers", () => {
      expect(isValidNumber(5)).toBe(true);
      expect(isValidNumber(0)).toBe(true);
      expect(isValidNumber(-10)).toBe(true);
      expect(isValidNumber(3.14)).toBe(true);
    });

    it("should return false for invalid numbers", () => {
      expect(isValidNumber(NaN)).toBe(false);
      expect(isValidNumber("5")).toBe(false);
      expect(isValidNumber(null)).toBe(false);
      expect(isValidNumber(undefined)).toBe(false);
      expect(isValidNumber(Infinity)).toBe(false);
    });
  });

  describe("isValidString", () => {
    it("should return true for valid strings", () => {
      expect(isValidString("Hello")).toBe(true);
      expect(isValidString("Produk A")).toBe(true);
    });

    it("should return false for invalid strings", () => {
      expect(isValidString("")).toBe(false);
      expect(isValidString("   ")).toBe(false);
      expect(isValidString(null)).toBe(false);
      expect(isValidString(undefined)).toBe(false);
      expect(isValidString(123)).toBe(false);
    });
  });

  describe("isPositiveNumber", () => {
    it("should return true for positive numbers only", () => {
      expect(isPositiveNumber(5)).toBe(true);
      expect(isPositiveNumber(0.1)).toBe(true);
    });

    it("should return false for zero and negative numbers", () => {
      expect(isPositiveNumber(0)).toBe(false);
      expect(isPositiveNumber(-5)).toBe(false);
      expect(isPositiveNumber(NaN)).toBe(false);
    });
  });

  describe("isNonNegativeNumber", () => {
    it("should return true for zero and positive numbers", () => {
      expect(isNonNegativeNumber(5)).toBe(true);
      expect(isNonNegativeNumber(0)).toBe(true);
      expect(isNonNegativeNumber(0.5)).toBe(true);
    });

    it("should return false for negative numbers", () => {
      expect(isNonNegativeNumber(-5)).toBe(false);
      expect(isNonNegativeNumber(NaN)).toBe(false);
    });
  });

  describe("isValidId", () => {
    it("should return true for valid positive integers", () => {
      expect(isValidId(1)).toBe(true);
      expect(isValidId("5")).toBe(true);
      expect(isValidId(100)).toBe(true);
    });

    it("should return false for invalid IDs", () => {
      expect(isValidId(0)).toBe(false);
      expect(isValidId(-5)).toBe(false);
      expect(isValidId("abc")).toBe(false);
      expect(isValidId(NaN)).toBe(false);
    });
  });

  describe("validateProductData", () => {
    it("should return no errors for valid product", () => {
      const product = {
        name: "Produk A",
        category: "Elektronik",
        price: 50000,
        stock: 10,
      };
      const errors = validateProductData(product);
      expect(errors).toHaveLength(0);
    });

    it("should return error for missing required fields on create", () => {
      const product = {
        name: "Produk A",
        category: "Elektronik",
        // price dan stock missing
      };
      const errors = validateProductData(product);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors.some((e) => e.includes("price"))).toBe(true);
      expect(errors.some((e) => e.includes("stock"))).toBe(true);
    });

    it("should return error for negative price", () => {
      const product = {
        name: "Produk A",
        category: "Elektronik",
        price: -5000,
        stock: 10,
      };
      const errors = validateProductData(product);
      expect(errors).toContain("price must be a number >= 0");
    });

    it("should return error for negative stock", () => {
      const product = {
        name: "Produk A",
        category: "Elektronik",
        price: 50000,
        stock: -5,
      };
      const errors = validateProductData(product);
      expect(errors).toContain("stock must be a number >= 0");
    });

    it("should return error for empty name", () => {
      const product = {
        name: "   ",
        category: "Elektronik",
        price: 50000,
        stock: 10,
      };
      const errors = validateProductData(product);
      expect(errors).toContain(
        "name is required and must be a non-empty string",
      );
    });

    it("should allow partial updates", () => {
      const productUpdate = {
        price: 75000,
      };
      const errors = validateProductData(productUpdate, true);
      expect(errors).toHaveLength(0);
    });
  });

  describe("validateTransactionItem", () => {
    it("should return no errors for valid item", () => {
      const item = {
        product_id: 1,
        quantity: 5,
      };
      const errors = validateTransactionItem(item, 0);
      expect(errors).toHaveLength(0);
    });

    it("should return error for missing product_id", () => {
      const item = {
        quantity: 5,
      };
      const errors = validateTransactionItem(item, 0);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0]).toContain("product_id");
    });

    it("should return error for invalid product_id", () => {
      const item = {
        product_id: -1,
        quantity: 5,
      };
      const errors = validateTransactionItem(item, 0);
      expect(errors.length).toBeGreaterThan(0);
    });

    it("should return error for zero quantity", () => {
      const item = {
        product_id: 1,
        quantity: 0,
      };
      const errors = validateTransactionItem(item, 0);
      expect(errors).toContain(
        "Item index 0: quantity must be a positive number (> 0)",
      );
    });

    it("should return error for negative quantity", () => {
      const item = {
        product_id: 1,
        quantity: -5,
      };
      const errors = validateTransactionItem(item, 2);
      expect(errors[0]).toContain("Item index 2");
      expect(errors[0]).toContain("quantity");
    });
  });
});
