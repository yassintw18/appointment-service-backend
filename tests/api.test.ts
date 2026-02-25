import request from "supertest";
import { createApp } from "../src/app";
import { sequelize } from "../src/config/database";

describe("Integration Tests", () => {
  let server: any;
  let appInstance: any;
  let token: string;
  let serviceId: string;

  beforeAll(async () => {
    //測試前重置資料庫
    await sequelize.sync({ force: true });
    appInstance = await createApp();
    server = appInstance.listen();
  });

  afterAll(async () => {
    await sequelize.close();
    await server.close();
  });

  describe("Auth API", () => {
    it("should register a new user", async () => {
      const res = await request(server)
        .post("/api/auth/register")
        .send({
          email: "test@example.com",
          password: "password123",
          name: "Tester"
        });
      expect(res.status).toBe(200);
      expect(res.body.data.email).toBe("test@example.com");
    });

    it("should login and return a JWT token", async () => {
      const res = await request(server)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "password123"
        });
      expect(res.status).toBe(200);
      expect(res.body.data.token).toBeDefined();
      token = res.body.data.token;
    });
  });

  describe("Service API", () => {
    it("should create a new service when authenticated", async () => {
      const res = await request(server)
        .post("/api/services")
        .set("Authorization", `Bearer ${token}`)
        .send({
          name: "Test Service",
          description: "Description",
          price: 500,
          showTime: 30,
          isPublic: true
        });
      expect(res.status).toBe(201);
      expect(res.body.data.name).toBe("Test Service");
      serviceId = res.body.data.id;
    });

    it("should list public services without authentication", async () => {
      const res = await request(server).get("/api/services");
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it("should update a service when owner", async () => {
      const res = await request(server)
        .put(`/api/services/${serviceId}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          price: 600
        });
      expect(res.status).toBe(200);
      expect(res.body.data.price).toBe(600);
    });

    it("should soft delete a service", async () => {
      const res = await request(server)
        .delete(`/api/services/${serviceId}`)
        .set("Authorization", `Bearer ${token}`);
      expect(res.status).toBe(204);

      // Verify it's not in public list anymore
      const listRes = await request(server).get("/api/services");
      const found = listRes.body.data.find((s: any) => s.id === serviceId);
      expect(found).toBeUndefined();
    });
  });
});
