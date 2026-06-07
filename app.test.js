const request = require("supertest");
const app = require("./app");

// Before tests fire up, clear database state completely
beforeEach(async () => {
  await app.locals.syncDb();
});

describe("Database CRUD Endpoints", () => {
  it("POST /items should insert into DB", async () => {
    const res = await request(app)
      .post("/items")
      .send({ name: "SQL Database Item" });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("SQL Database Item");
  });

  it("GET /items should return records", async () => {
    // Create an initial entry manually first
    await request(app).post("/items").send({ name: "Pre-existing" });

    const res = await request(app).get("/items");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  it("PUT /items/:id should modify DB record", async () => {
    const created = await request(app)
      .post("/items")
      .send({ name: "Original Name" });
    const res = await request(app)
      .put(`/items/${created.body.id}`)
      .send({ name: "Altered Name" });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Altered Name");
  });

  it("DELETE /items/:id should drop DB row", async () => {
    const created = await request(app)
      .post("/items")
      .send({ name: "To Delete" });
    const res = await request(app).delete(`/items/${created.body.id}`);
    expect(res.statusCode).toBe(204);
  });
});
