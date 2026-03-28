import type { HttpContext } from '@adonisjs/core/http'
import Category from '#models/category'

export default class CategoriesController {
  // GET /categories
  async index({ response }: HttpContext) {
    const categories = await Category.all()
    return response.ok(categories)
  }

  // POST /categories
  async store({ request, response }: HttpContext) {
    const payload = request.only(['name'])

    const category = await Category.create(payload)
    return response.created(category)
  }

  // GET /categories/:id
  async show({ params, response }: HttpContext) {
    const category = await Category.find(params.id)
    if (!category) return response.notFound({ message: 'Catégorie introuvable' })
    return category
  }

  // PUT /categories/:id
  async update({ params, request, response }: HttpContext) {
    const category = await Category.find(params.id)
    if (!category) return response.notFound({ message: 'Catégorie introuvable' })

    const payload = request.only(['name'])

    category.merge(payload)
    await category.save()
    return response.ok(category)
  }

  // DELETE /categories/:id
  async destroy({ params, response }: HttpContext) {
    const category = await Category.find(params.id)
    if (!category) return response.notFound({ message: 'Catégorie introuvable' })

    await category.delete()
    return response.ok({ message: 'Catégorie supprimée avec succès' })
  }
}
