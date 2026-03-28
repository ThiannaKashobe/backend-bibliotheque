import { BaseModel, column, beforeSave } from '@adonisjs/lucid/orm'
import hash from '@adonisjs/core/services/hash'
import { DateTime } from 'luxon'

export default class AccessToken extends BaseModel {
  public static table = 'auth_access_tokens' // 👈 ici on indique le nom correct de la table

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare tokenableId: number

  @column()
  declare tokenableType: string

  @column()
  declare type: string

  @column()
  declare name?: string | null

  @column()
  declare hash: string

  @column()
  declare abilities: string

  @column.dateTime()
  declare createdAt?: DateTime | null

  @column.dateTime()
  declare updatedAt?: DateTime | null

  @column.dateTime()
  declare lastUsedAt?: DateTime | null

  @column.dateTime()
  declare expiresAt?: DateTime | null

  @beforeSave()
  public static async hashToken(accessToken: AccessToken) {
    if (accessToken.$dirty.hash) {
      accessToken.hash = await hash.make(accessToken.hash)
    }
  }

  // Tu peux gérer la relation polymorphe manuellement dans tes méthodes
  // Par exemple, une méthode pour récupérer le modèle lié selon tokenableType et tokenableId
}
