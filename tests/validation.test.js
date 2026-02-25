"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const schemas_1 = require("../src/validation/schemas");
describe("validation schemas", () => {
    it("accepts valid register payload", () => {
        const result = schemas_1.registerSchema.validate({
            email: "test@example.com",
            password: "secret123",
            name: "Tester"
        });
        expect(result.error).toBeUndefined();
    });
    it("rejects invalid login payload", () => {
        const result = schemas_1.loginSchema.validate({
            email: "not-an-email",
            password: "123"
        });
        expect(result.error).toBeDefined();
    });
});
