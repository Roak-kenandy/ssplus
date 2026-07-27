import 'dotenv/config'
import path from 'path'
import { fileURLToPath } from 'url'
import app from './app.js'
import { env } from './config/env.js'
import { testConnection } from './config/database.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const initSqlPath = path.resolve(__dirname, '../../database/init.sql')
const quickFixPath = path.resolve(__dirname, '../../database/quick-fix-user.sql')

async function bootstrap() {
  try {
    await testConnection()
    console.log('✓ MySQL connected')
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('✗ MySQL connection failed:', message)

    if (message.includes('Access denied')) {
      console.error('\n── The SS_PLUS database user does not exist yet ──\n')
      console.error('Option 1 — MySQL Workbench (recommended):')
      console.error('  1. Connect as root')
      console.error(`  2. Open and execute: ${quickFixPath}`)
      console.error('  3. Then execute:       ' + initSqlPath)
      console.error('\nOption 2 — Terminal (from project root):')
      console.error(`  mysql -u root -p < "${initSqlPath}"`)
      console.error('\nCurrent server/.env:')
      console.error(`  DB_USER=${env.DB_USER}  DB_PASSWORD=${env.DB_PASSWORD}`)
      console.error(`  DB_NAME=${env.DB_NAME}  DB_HOST=${env.DB_HOST}`)
    }

    process.exit(1)
  }

  app.listen(env.PORT, () => {
    console.log(`✓ SS PLUS API running on http://localhost:${env.PORT}`)
    console.log(`  Health: http://localhost:${env.PORT}/api/v1/health`)
  })
}

bootstrap()
