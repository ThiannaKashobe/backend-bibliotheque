import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class UsersController {
  public async index({ response }: HttpContext) {
    const users = await User.all()
    return response.json(users)
  }

  public async store({ request, response }: HttpContext) {
    try {
      const data = request.only(['title', 'isRead']) // <- Assure-toi que ces champs existent bien dans le modèle Book
      const book = await Book.create(data)

      return response.created({
        message: 'Livre ajouté avec succès',
        book,
      })
    } catch (error) {
      console.error('❌ Erreur côté serveur :', error)
      return response.badRequest({
        message: 'Erreur lors de la création du livre',
        error: error.message,
      })
    }
  }
}
