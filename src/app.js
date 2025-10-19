// const { envs } = require('./config/env')
import { envs } from './config/env.js'

// const { starServer } = requiere('./server/server')
import { starServer } from './server/server.js'

const main = () => {
    starServer({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH,
    })
}
// funcioón autocompletada
// agnóstica porque no tiene nombre
// Autoconvocada porque la ejecutamos con los parentesis
;(async () => {
    main()
})()
