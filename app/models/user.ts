import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'
import Book from '#models/book'
import AccessToken from '#models/access_token'
import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class User extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string | null

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  // Relation avec Book (relation classique hasMany)
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>

  /**
   * Accès manuel aux tokens via une requête polymorphe
   */
  public async accessTokens() {
    return AccessToken.query().where('tokenable_type', 'users').andWhere('tokenable_id', this.id)
  }
}
