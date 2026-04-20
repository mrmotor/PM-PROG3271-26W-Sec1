module.exports = {
  bail: true,
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  roots: ["src"],
  testMatch: ["**/src/controller/__tests__/**"],
  transform: {
    "^.+\\.tsx?$": "ts-jest",
  },
  verbose: true,
};
