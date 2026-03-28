import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Category from '#models/category'

export default class CategorySeeder extends BaseSeeder {
  public async run() {
    await Category.createMany([{ name: 'Roman' }, { name: 'Science' }, { name: 'Histoire' }])
  }
}
