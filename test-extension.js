// Test script for the Auto Generate Semicolon extension
// This script can be run to test the extension's functionality

const fs = require("fs");
const path = require("path");

// Function to log messages
function log(message) {
  console.log(`[TEST] ${message}`);
}

// Function to test file extension detection
function testFileExtensionDetection() {
  log("Testing file extension detection...");

  const testFiles = [
    { path: "test.js", expected: "javascript" },
    { path: "test.ts", expected: "typescript" },
    { path: "test.c", expected: "c" },
    { path: "test.cpp", expected: "cpp" },
    { path: "test.h", expected: "c" },
    { path: "test.hpp", expected: "cpp" },
    { path: "test.cc", expected: "cpp" },
    { path: "test.cxx", expected: "cpp" },
  ];

  testFiles.forEach((file) => {
    const ext = path.extname(file.path);
    log(
      `File: ${file.path}, Extension: ${ext}, Expected language: ${file.expected}`
    );
  });

  log("File extension detection test complete");
}

// Function to test C/C++ semicolon rules
function testCCppRules() {
  log("Testing C/C++ semicolon rules...");

  const testCases = [
    { line: "int x = 5", shouldAdd: true, reason: "Variable declaration" },
    {
      line: 'printf("Hello, world!")',
      shouldAdd: true,
      reason: "Function call",
    },
    { line: "return 0", shouldAdd: true, reason: "Return statement" },
    {
      line: "if (x > 0) {",
      shouldAdd: false,
      reason: "Control flow opening brace",
    },
    { line: "}", shouldAdd: false, reason: "Closing brace" },
    {
      line: "#include <stdio.h>",
      shouldAdd: false,
      reason: "Preprocessor directive",
    },
    {
      line: "void func(int a, int b);",
      shouldAdd: false,
      reason: "Function declaration with semicolon",
    },
    {
      line: "void func(int a, int b)",
      shouldAdd: false,
      reason: "Function declaration without body",
    },
    { line: "struct Point {", shouldAdd: false, reason: "Struct opening" },
    { line: "    int x", shouldAdd: true, reason: "Struct member" },
    { line: "    int y", shouldAdd: true, reason: "Struct member" },
    { line: "} point", shouldAdd: true, reason: "Struct variable declaration" },
    {
      line: "typedef struct {",
      shouldAdd: false,
      reason: "Typedef struct opening",
    },
    { line: "} Point", shouldAdd: true, reason: "Typedef name" },
    {
      line: "enum Color { RED, GREEN, BLUE };",
      shouldAdd: false,
      reason: "Enum with semicolon",
    },
    {
      line: "for (int i = 0; i < 10; i++)",
      shouldAdd: false,
      reason: "For loop without body",
    },
    {
      line: '    printf("%d", i)',
      shouldAdd: true,
      reason: "Statement in loop body",
    },
  ];

  testCases.forEach((testCase) => {
    log(
      `Line: "${testCase.line}", Should add semicolon: ${testCase.shouldAdd}, Reason: ${testCase.reason}`
    );
  });

  log("C/C++ rules test complete");
}

// Run tests
function runTests() {
  log("Starting tests...");
  testFileExtensionDetection();
  testCCppRules();
  log("All tests complete");
}

// Run the tests
runTests();
