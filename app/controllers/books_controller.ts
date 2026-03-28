import type { HttpContext } from '@adonisjs/core/http'
import Book from '#models/book'
import Category from '#models/category'

export default class BooksController {
  // 🟢 GET /books
  public async index({ response }: HttpContext) {
    console.log('📚 Récupération de tous les livres...')
    const books = await Book.query().preload('user').preload('category')
    console.log(`✅ ${books.length} livre(s) trouvé(s).`)
    return response.ok(books)
  }

  // 🟢 POST /books
  public async store({ request, response }: HttpContext) {
    console.log("📝 Tentative d'ajout d'un nouveau livre...")
    const data = request.only(['title', 'userId', 'categoryId', 'isRead'])
    console.log('📥 Données reçues :', data)

    if (!data.userId) {
      return response.status(400).json({ message: 'Le champ userId est obligatoire.' })
    }

    if (data.categoryId) {
      const category = await Category.find(data.categoryId)
      if (!category) {
        return response.status(400).json({ message: 'Catégorie non trouvée.' })
      }
    } else {
      data.categoryId = null
    }

    if (data.isRead === undefined) {
      data.isRead = false
    }

    // Création du livre
    let book = await Book.create(data)

    // Recharger le livre avec relations
    book = await Book.query().where('id', book.id).preload('user').preload('category').firstOrFail()

    console.log('✅ Livre créé avec succès :', book.toJSON())
    return response.created(book)
  }

  // 🟢 PUT/PATCH /books/:id
  public async update({ params, request, response }: HttpContext) {
    console.log(`✏️ Tentative de mise à jour du livre avec ID : ${params.id}`)
    const book = await Book.find(params.id)

    if (!book) {
      console.warn('❌ Livre non trouvé')
      return response.notFound({ message: 'Livre non trouvé' })
    }

    const data = request.only(['title', 'categoryId', 'isRead'])
    console.log('📥 Nouvelles données :', data)

    if (data.categoryId) {
      const category = await Category.find(data.categoryId)
      if (!category) {
        return response.status(400).json({ message: 'Catégorie non trouvée.' })
      }
    } else if (data.categoryId === null) {
      data.categoryId = null
    }

    book.merge(data)
    await book.save()

    // Recharger le livre avec relations
    const updatedBook = await Book.query().where('id', book.id).preload('user').preload('category').firstOrFail()

    console.log('✅ Livre mis à jour avec succès :', updatedBook.toJSON())
    return response.ok(updatedBook)
  }

  // 🟢 DELETE /books/:id
  public async destroy({ params, response }: HttpContext) {
    console.log(`🗑️ Tentative de suppression du livre avec ID : ${params.id}`)
    const book = await Book.find(params.id)

    if (!book) {
      console.warn('❌ Livre non trouvé')
      return response.notFound({ message: 'Livre non trouvé' })
    }

    await book.delete()
    console.log('✅ Livre supprimé avec succès')
    return response.ok({ message: 'Livre supprimé avec succès' })
  }
    // 🟢 GET /books/:id
  public async show({ params, response }: HttpContext) {
    console.log(`🔍 Recherche du livre avec ID : ${params.id}`)
    const book = await Book.query()
      .where('id', params.id)
      .preload('user')
      .preload('category')
      .first()

    if (!book) {
      console.warn('❌ Livre non trouvé')
      return response.notFound({ message: 'Livre non trouvé' })
    }

    console.log('✅ Livre trouvé :', book.toJSON())
    return response.ok(book)
  }
}
