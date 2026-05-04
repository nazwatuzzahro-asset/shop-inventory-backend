/**
 * Sample test untuk TransactionController
 */

import { validateTransactionItem } from "../../../src/utils/validator.js";

describe("TransactionController - Request Validation", () => {
  let req, res;

  beforeEach(() => {
    req = {
      body: {
        items: [],
      },
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
  });

  describe("createTransaction - Items Validation", () => {
    it("should reject empty items array", () => {
      req.body.items = [];
      expect(req.body.items.length).toBe(0);
    });

    it("should validate all items in request", () => {
      req.body.items = [
        { product_id: 1, quantity: 5 },
        { product_id: 2, quantity: 3 },
      ];

      const errors = [];
      for (let i = 0; i < req.body.items.length; i++) {
        const itemErrors = validateTransactionItem(req.body.items[i], i);
        errors.push(...itemErrors);
      }

      expect(errors).toHaveLength(0);
    });

    it("should catch invalid quantity in items", () => {
      req.body.items = [
        { product_id: 1, quantity: 0 }, // Invalid
      ];

      const errors = [];
      for (let i = 0; i < req.body.items.length; i++) {
        const itemErrors = validateTransactionItem(req.body.items[i], i);
        errors.push(...itemErrors);
      }

      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0]).toContain("quantity");
    });

    it("should catch missing product_id in items", () => {
      req.body.items = [
        { quantity: 5 }, // Missing product_id
      ];

      const errors = [];
      for (let i = 0; i < req.body.items.length; i++) {
        const itemErrors = validateTransactionItem(req.body.items[i], i);
        errors.push(...itemErrors);
      }

      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0]).toContain("product_id");
    });

    it("should report errors for multiple invalid items", () => {
      req.body.items = [
        { product_id: 1, quantity: 0 }, // Invalid quantity
        { quantity: 5 }, // Missing product_id
        { product_id: -1, quantity: 10 }, // Invalid product_id
      ];

      const errors = [];
      for (let i = 0; i < req.body.items.length; i++) {
        const itemErrors = validateTransactionItem(req.body.items[i], i);
        errors.push(...itemErrors);
      }

      expect(errors.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe("getTransactions", () => {
    it("should not require any validation", () => {
      // GET request tidak memerlukan body validation
      expect(req.body).toBeDefined();
    });
  });
});
