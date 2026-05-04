export default {
  testEnvironment: "node",
  transform: {},
  testMatch: ["**/tests/**/*.test.js"],
  collectCoverageFrom: [
    "src/**/*.js",
    "!src/**/*.test.js",
    "!src/generated/**",
  ],
  coveragePathIgnorePatterns: ["/node_modules/", "/tests/"],
};
