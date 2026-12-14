module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/src/test/styleMock.cjs",
    "\\.(jpg|jpeg|png|gif|svg)$": "<rootDir>/src/test/fileMock.cjs",
  },
};
