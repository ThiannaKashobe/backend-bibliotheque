import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Book from '#models/book'

export default class Category extends BaseModel {
  @column({ isPrimary: true })
  public id!: number

  @column()
  public name!: string

  @hasMany(() => Book)
  public books!: HasMany<typeof Book>
}
