// EASY · Menu API · Tasks E1, E2, E3
import { beforeEach, describe, expect, it } from 'vitest'
import request from 'supertest'
import { z } from 'zod'
import { createApp } from '../src/app'
import { DishSchema } from '../src/menu'

let app: ReturnType<typeof createApp>
beforeEach(() => {
  app = createApp()
})

describe('E1 · GET /api/menu', () => {
  // Example to get you started
  it('returns all four dishes in the promised shape', async () => {
    const res = await request(app).get('/api/menu')

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(4)
    expect(() => z.array(DishSchema).parse(res.body)).not.toThrow()
  })

  it('returns one dish by id', async() =>{
    const res = await request(app).get(`/api/menu/4`)

    expect(res.status).toBe(200)
    expect(res.body.name).toBe('Cloudberry Parfait')
  })

  it('returns 404 for an id that is not a number', async () =>{
    const res = await request(app).get(`/api/menu/abc`)

    expect(res.status).toBe(404)
    expect(res.body.error).toBe('Dish not found')
  })

   it('returns 404 for an id that does not exist', async () =>{
    const res = await request(app).get(`/api/menu/99`)

    expect(res.status).toBe(404)
    expect(res.body.error).toBe('Dish not found')
  })

   it('returns 404 for id 0', async () =>{
    const res = await request(app).get(`/api/menu/0`)

    expect(res.status).toBe(404)
    expect(res.body.error).toBe('Dish not found')
  })
  
})

describe('E2 · POST /api/menu', () => {
  it('creates a dish and returns 201', async () =>{
    const res = await request(app)
     .post('/api/menu')
     .send({
      name: 'Gnocchi',
      price: 110,
      category: 'MAIN'
     })

    expect(res.status).toBe(201)
    expect(res.body.id).toBe(5)
    expect(res.body.vegetarian).toBe(false)
  })

  it('has five dishes after adding one', async () => {
    await request(app)
     .post('/api/menu')
     .send({
      name: 'Gnocchi',
      price: 110,
      category: 'MAIN'
    })

    const res = await request(app).get('/api/menu')

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(5)
  })

  it('returns 400 for a negative price', async () => {
    const res = await request(app)
    .post('/api/menu')
    .send({
      name: 'Test',
      price: -20,
      category: 'STARTER'
    })

    expect(res.status).toBe(400)
    expect(res.body.issues).toHaveProperty('price')
    expect(res.body.issues).not.toHaveProperty('name')
  })

  it('returns 400 when price is sent as text', async () => {
    const res = await request(app)
    .post('/api/menu')
    .send({
      name: 'Test',
      price: '210',
      category: 'STARTER'
    })

    expect(res.status).toBe(400)
    expect(res.body.issues).toHaveProperty('price')
    expect(res.body.issues).not.toHaveProperty('name')
  
  })
  

  it('returns 400 for a price with decimals', async () => {
    const res = await request(app)
    .post('/api/menu')
    .send({
      name: 'Test Dish',
      price: 210.5,
      category: 'STARTER'
    })

    expect(res.status).toBe(400)
    expect(res.body.issues).toHaveProperty('price')
    expect(res.body.issues).not.toHaveProperty('name')
  
  })

  it('returns 400 for an unknown category', async () => {
    const res = await request(app)
    .post('/api/menu')
    .send({
      name: 'Test Dish',
      price: 210,
      category: 'SNACK'
    })

    expect(res.status).toBe(400)
    expect(res.body.issues).toHaveProperty('category')
    expect(res.body.issues).not.toHaveProperty('name')
    expect(res.body.issues).not.toHaveProperty('price')
  
  })

  it('rejects a name containing only spaces', async () => {
    const res = await request(app)
     .post('/api/menu')
     .send({
      name: '   ',
      price: 100,
      category: 'STARTER'
    })
    expect(res.status).toBe(400)
    expect(res.body.issues).toHaveProperty('name')
    expect(res.body.issues).not.toHaveProperty('category')
    expect(res.body.issues).not.toHaveProperty('price')
  })
})

describe('E3 · GET /api/menu with filters', () => {
  it('filters by category', async () => {
    const res = await request(app).get('/api/menu').query({ category: 'MAIN' })

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(2)
    expect(res.body.every((dish: { category: string }) => dish.category === 'MAIN')).toBe(true)
  })

  it('filters by vegetarian', async () => {
    const res = await request(app).get('/api/menu').query({ vegetarian: 'true' })

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(2)
    expect(res.body.every((dish: { vegetarian: boolean }) => dish.vegetarian === true)).toBe(true)
  })

  it('filters by category and vegetarian', async () => {
    const res = await request(app).get('/api/menu').query({  category: 'MAIN', vegetarian: 'true' })

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(1)
    expect(res.body.every((dish: { category: string; vegetarian: boolean }) => dish.category === 'MAIN' && dish.vegetarian === true)).toBe(true)
  })

  it('returns 200 with an empty list when nothing matches', async () => {
    const res = await request(app).get('/api/menu').query({ category: 'STARTER', vegetarian: 'true' })

    expect(res.status).toBe(200)
    expect(res.body).toEqual([])
  })

  it('returns 400 for an invalid category filter', async () => {
    const res = await request(app).get('/api/menu').query({ category: 'SNACK' })

    expect(res.status).toBe(400)
    expect(res.body.issues).toHaveProperty('category')
  })

  it('returns 400 for an invalid vegeterian filter', async () => {
    const res = await request(app).get('/api/menu').query({ vegetarian: 'yes' })

    expect(res.status).toBe(400)
    expect(res.body.issues).toHaveProperty('vegetarian')
  })
  
})
