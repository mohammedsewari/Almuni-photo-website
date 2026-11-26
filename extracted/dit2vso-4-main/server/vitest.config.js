import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'

export default defineConfig({
    test: {
        environment: 'node',
        // NODE_ENV is always test here, whatever a .env file says: tests must never touch db/database.dev.sqlite
        env: { ...loadEnv('test', process.cwd(), ''), NODE_ENV: 'test' },
    },
})