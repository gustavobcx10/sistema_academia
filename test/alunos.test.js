import request from "supertest"
import app from "../src/app.js"

let token

beforeAll(async () => {

  const response = await request(app)
    .post("/auth/login")
    .send({
      email: "thales@gmail.com",
      senha: "12345678"
    })

  token = response.body.token
})

describe("Testes Alunos", () => {

  test("Deve listar alunos", async () => {

    const response = await request(app)
      .get("/alunos")
      .set("Authorization", `Bearer ${token}`)

    expect(response.statusCode).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })

})