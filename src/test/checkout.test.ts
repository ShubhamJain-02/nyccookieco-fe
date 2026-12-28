import { describe, expect, it } from "vitest";
import { validateCheckout, type CheckoutDetails } from "@/lib/checkout";

const completeDetails: CheckoutDetails = {
  name: "Alex Morgan",
  phone: "+91 98765 43210",
  email: "alex@example.com",
  address: "21 Baker Street, Bandra West, Mumbai",
  pincode: "400050",
  instructions: "Leave with security",
};

describe("checkout validation", () => {
  it("accepts complete delivery details", () => {
    expect(validateCheckout(completeDetails)).toEqual({});
  });

  it("requires the customer, contact, and delivery fields from the checkout brief", () => {
    const errors = validateCheckout({ name: "", phone: "", email: "", address: "", pincode: "", instructions: "" });
    expect(errors.name).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.address).toBeTruthy();
    expect(errors.pincode).toBeTruthy();
    expect(errors.instructions).toBeUndefined();
  });

  it("rejects a pincode that is not six digits", () => {
    expect(validateCheckout({ ...completeDetails, pincode: "40005" }).pincode).toBeTruthy();
  });
});
