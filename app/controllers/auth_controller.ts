import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import AccessToken from '#models/access_token'
import vine from '@vinejs/vine'
import hash from '@adonisjs/core/services/hash'
import crypto from 'crypto'

export default class AuthController {
  private registerValidator = vine.compile(
    vine.object({
      name: vine.string().minLength(3),
      email: vine.string().email(),
      password: vine.string().minLength(6),
    })
  )

  async register({ request, response }: HttpContext) {
    console.log('📥 Réception des données du formulaire d’inscription')

    const payload = await request.validateUsing(this.registerValidator)
    console.log('✅ Données validées :', payload)

    const hashedPassword = await hash.make(payload.password)
    console.log('🔐 Mot de passe haché :', hashedPassword)

    const user = await User.create({
      name: payload.name,
      email: payload.email,
      password: hashedPassword,
    })
    console.log('👤 Utilisateur créé :', user)

    // Générer un token aléatoire
    const rawToken = crypto.randomBytes(32).toString('hex')
    const hashedToken = await hash.make(rawToken)

    // Créer le token lié à l'utilisateur (relation polymorphe manuelle)
    const token = await AccessToken.create({
      tokenableId: user.id,
      tokenableType: 'users', // très important pour la relation polymorphe
      type: 'api',
      name: 'default',
      abilities: JSON.stringify(['*']),
      hash: hashedToken,
      expiresAt: null,
      lastUsedAt: null,
    })

    console.log('🔑 Token créé :', token)

    const { password, ...userSafe } = user.toJSON()
    return response.created({
      user: userSafe,
      token: {
        type: 'bearer',
        token: rawToken, // Le token non haché à envoyer au client
      },
    })
  }

  async login({ request, response }: HttpContext) {
    console.log('📥 Tentative de connexion')

    const { email, password } = request.only(['email', 'password'])
    console.log('📧 Email reçu :', email)

    const user = await User.findBy('email', email)
    if (!user) {
      console.log('❌ Utilisateur non trouvé')
      return response.unauthorized({ message: 'Identifiants invalides' })
    }

    const isValid = await hash.verify(user.password, password)
    console.log('🔍 Mot de passe valide ? :', isValid)

    if (!isValid) {
      return response.unauthorized({ message: 'Identifiants invalides' })
    }

    // Générer un nouveau token aléatoire
    const rawToken = crypto.randomBytes(32).toString('hex')
    const hashedToken = await hash.make(rawToken)

    // Créer le token lié à l'utilisateur (relation polymorphe manuelle)
    const token = await AccessToken.create({
      tokenableId: user.id,
      tokenableType: 'users',
      type: 'api',
      name: 'default',
      abilities: JSON.stringify(['*']),
      hash: hashedToken,
      expiresAt: null,
      lastUsedAt: null,
    })

    console.log('🔑 Token créé :', token)

    const { password: pw, ...userSafe } = user.toJSON()
    return response.ok({
      user: userSafe,
      token: {
        type: 'bearer',
        token: rawToken,
      },
    })
  }

  async logout({ auth, response }: HttpContext) {
    console.log('👋 Déconnexion de l’utilisateur')

    await auth.use('api').revoke()
    console.log('✅ Token révoqué')

    return response.ok({ message: 'Déconnexion réussie' })
  }
}
