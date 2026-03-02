const request = require("supertest");
const app = require("../app"); 

describe("POST /api/car-value", () => {

  test("returns car value for valid input", async () => {

    const response = await request(app)
      .post("/api/car-value")
      .send({
        model: "Accord",
        year: 2005
      });

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      car_value: 6405
    });

  });

  test("returns error for invalid input", async () => {

    const response = await request(app)
      .post("/api/car-value")
      .send({
        model: "",
        year: 2005
      });

    expect(response.status).toBe(400);

    expect(response.body).toEqual({
      error: "there is an error"
    });

  });

});

