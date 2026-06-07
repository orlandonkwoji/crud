const request = require("supertest");
const app = require("./app");

describe("CRUD API Endpoints", () => {
  // Test READ
  it("GET /items should return all items", async () => {
    const res = await request(app).get("/items");
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveLength(2);
  });

  // Test CREATE
  it("POST /items should create a new item", async () => {
    const res = await request(app).post("/items").send({ name: "New Item" });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("New Item");
  });

  // Test UPDATE
  it("PUT /items/:id should update an existing item", async () => {
    const res = await request(app)
      .put("/items/1")
      .send({ name: "Updated Item 1" });
    expect(res.statusCode).toEqual(200);
    expect(res.body.name).toBe("Updated Item 1");
  });

  // Test DELETE
  it("DELETE /items/:id should delete an item", async () => {
    const res = await request(app).delete("/items/1");
    expect(res.statusCode).toEqual(204);
  });
});
