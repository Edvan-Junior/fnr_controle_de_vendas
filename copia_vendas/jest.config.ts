import type { Config } from '@jest/types'

const config: Config.InitialOptions = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testTimeout: 20000,
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
}

export default config
