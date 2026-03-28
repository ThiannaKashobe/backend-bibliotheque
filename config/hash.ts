import { defineConfig, drivers } from '@adonisjs/core/hash'

const hashConfig = defineConfig({
  default: 'bcrypt', // ✅ on change ici

  list: {
    bcrypt: drivers.bcrypt({
      rounds: 10, // tu peux augmenter ce nombre pour plus de sécurité (ex: 12)
    }),
  },
})

export default hashConfig

/**
 * Inferring types for the list of hashers you have configured
 * in your application.
 */
declare module '@adonisjs/core/types' {
  export interface HashersList extends InferHashers<typeof hashConfig> {}
}
