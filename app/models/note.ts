import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import User from '#models/user'
import Book from '#models/book'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
export default class Note extends BaseModel {
  @column({ isPrimary: true })
  public id!: number

  @column()
  public userId!: number

  @column()
  public bookId!: number

  @column()
  public rating!: number

  @column()
  public comment!: string | null

  @belongsTo(() => User)
  public user!: BelongsTo<typeof User>

  @belongsTo(() => Book)
  public book!: BelongsTo<typeof Book>
}
