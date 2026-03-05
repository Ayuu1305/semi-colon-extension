# Auto Generate Semicolon

A Visual Studio Code extension that intelligently inserts semicolons in JavaScript, TypeScript, C, and C++ code.

## Features

- Automatically adds semicolons to the end of lines where they are needed
- Smart detection of where semicolons should and shouldn't be added
- Simple keyboard shortcut (Ctrl+Shift+; or Cmd+Shift+; on Mac) to trigger the semicolon insertion
- Works with JavaScript, TypeScript, C, and C++ files
- Language-specific rules for accurate semicolon placement

## Usage

1. Open a JavaScript, TypeScript, C, or C++ file in VS Code
2. Press `Ctrl+Shift+;` (or `Cmd+Shift+;` on Mac) to automatically add semicolons to your code
3. Alternatively, open the Command Palette (Ctrl+Shift+P) and search for "Insert Semicolons"

## How It Works

The extension analyzes each line of your code and determines whether a semicolon should be added based on language-specific syntax rules. It avoids adding semicolons in cases where they would be incorrect, such as:

### For JavaScript/TypeScript:

- Lines that already end with a semicolon
- Lines ending with opening/closing braces, brackets, or parentheses
- Lines that are part of multi-line statements
- Comment lines
- Lines that start with specific keywords like `if`, `for`, `while`, etc.

### For C/C++:

- Lines that already end with a semicolon
- Lines ending with opening/closing braces
- Preprocessor directives (lines starting with #)
- Comment lines
- Function declarations without a body
- Control structures like if, for, while (when they don't have a body yet)

## Requirements

- Visual Studio Code 1.60.0 or higher

## Extension Settings

This extension does not add any settings to VS Code.

## Known Issues

- The extension may not correctly handle all edge cases in complex JavaScript code
- Template literals spanning multiple lines might not be processed correctly

## Release Notes

### 0.1.0

Initial release of Auto Generate Semicolon

---

## Development

### Building the Extension

1. Clone the repository
2. Run `npm install` to install dependencies
3. Press F5 to launch the extension in debug mode

### Testing

Run `npm test` to execute the extension tests.

### Packaging

Run `vsce package` to create a VSIX file that can be installed in VS Code.

---

**Enjoy!**
