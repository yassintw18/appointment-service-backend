import { loginSchema, registerSchema } from "../src/validation/schemas";

describe("validation schemas", () => {
  it("accepts valid register payload", () => {
    const result = registerSchema.validate({
      email: "test@example.com",
      password: "password123",
      name: "Test"
    });
    expect(result.error).toBeUndefined();
  });

  it("rejects invalid login payload", () => {
    const result = loginSchema.validate({
      email: "not_an_email",
      password: "123"
    });
    expect(result.error).toBeDefined();
  });
});

