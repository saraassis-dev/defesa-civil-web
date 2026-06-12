import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: [
    '**/*.service.test.ts',
    '**/*.controller.test.ts',
    '**/*.integration.test.ts'
  ],
  clearMocks: true,
  collectCoverageFrom: [
    'src/app.ts',
    'src/controllers/{familia,usuario}.controller.ts',
    'src/dtos/{comum,familia}.dto.ts',
    'src/middlewares/**/*.ts',
    'src/routes/**/*.ts',
    'src/services/{familia,usuario}.service.ts',
    'src/utils/{csv,http,idade,prioridade}.util.ts',
    '!src/server.ts'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'json-summary'],
  coverageThreshold: {
    global: {
      lines: 50,
      functions: 50
    },
    'src/services/{familia,usuario}.service.ts': {
      lines: 80,
      functions: 80
    }
  },
  setupFiles: ['<rootDir>/tests/jest.setup.ts']
};

export default config;
