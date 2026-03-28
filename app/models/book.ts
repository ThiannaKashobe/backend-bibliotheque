import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import Category from '#models/category'
import Note from '#models/note'
import { DateTime } from 'luxon'  // N'oublie pas d'importer DateTime

export default class Book extends BaseModel {
  @column({ isPrimary: true })
  public id!: number

  @column()
  public title!: string

  @column()
  public userId!: number

  @column()
  public categoryId!: number | null

  @column()
  public isRead: boolean = false

  @column.dateTime({ autoCreate: true })
  public createdAt!: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true }) // Création + mise à jour automatique
  public updatedAt!: DateTime

  @belongsTo(() => User)
  public user!: BelongsTo<typeof User>

  @belongsTo(() => Category)
  public category!: BelongsTo<typeof Category>

  @hasMany(() => Note)
  public notes!: HasMany<typeof Note>
}
