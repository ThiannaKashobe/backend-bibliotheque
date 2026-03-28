import router from '@adonisjs/core/services/router'
import server from '@adonisjs/core/services/server'

server.errorHandler(() => import('#exceptions/handler'))

server.use([
  () => import('#middleware/container_bindings_middleware'),
  () => import('#middleware/force_json_response_middleware'),
  () => import('@adonisjs/cors/cors_middleware'),
])

router.use([
  () => import('@adonisjs/core/bodyparser_middleware'),
  // Suppression du middleware auth initialize
  // () => import('@adonisjs/auth/http/middleware/initialize'), 
])

export const middleware = router.named({
  // Suppression du middleware auth nommé
  // auth: () => import('@adonisjs/auth/http/middleware/auth'),
})
