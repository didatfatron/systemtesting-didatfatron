import { describe, it, expect } from "vitest";
import {
  KioskError,
  UnknownProductError,
  InvalidBarcodeError,
  InvalidQuantityError,
  AgeRestrictedError,
  CouponError,
  PaymentError,
  InsufficientStockError,
  InventoryError,
} from "../src/errors.js";

describe("Error Classes", () => {
  it("KioskError inherits from Error", () => {
    const error = new KioskError("Test error");

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Test error");
  });

  it("all specific errors inherit from KioskError", () => {
    const errorClasses = [
      UnknownProductError,
      InvalidBarcodeError,
      InvalidQuantityError,
      AgeRestrictedError,
      CouponError,
      PaymentError,
      InsufficientStockError,
      InventoryError,
    ];

    for (const ErrorClass of errorClasses) {
      const error = new ErrorClass("Test message");

      expect(error).toBeInstanceOf(ErrorClass);
      expect(error).toBeInstanceOf(KioskError);
      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe("Test message");
    }
  });
});
