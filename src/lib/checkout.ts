export type CheckoutDetails = {
  name: string;
  phone: string;
  email: string;
  address: string;
  pincode: string;
  instructions: string;
};

export type CheckoutErrors = Partial<Record<keyof CheckoutDetails, string>>;

export function validateCheckout(details: CheckoutDetails): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (details.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[+\d][\d\s-]{7,14}$/.test(details.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (details.address.trim().length < 10) {
    errors.address = "Add a complete delivery address.";
  }
  if (!/^\d{6}$/.test(details.pincode.trim())) {
    errors.pincode = "Enter a 6-digit pincode.";
  }
  return errors;
}
