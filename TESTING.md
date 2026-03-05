# Testing Guide for Auto Generate Semicolon Extension

This guide will help you test the Auto Generate Semicolon extension to ensure it's working correctly with all supported languages.

## Prerequisites

- Visual Studio Code 1.60.0 or higher
- The Auto Generate Semicolon extension installed

## Testing Process

### 1. Launch the Extension in Debug Mode

1. Open the extension project in VS Code
2. Press F5 to start debugging
3. This will launch a new VS Code window with the extension loaded

### 2. Test with JavaScript Files

1. Open the sample.js file or create a new JavaScript file
2. Add some code without semicolons, for example:
   ```javascript
   const x = 5;
   let y = 10;
   console.log("Hello, world!");
   function add(a, b) {
     return a + b;
   }
   ```
3. Press Ctrl+Shift+; (or Cmd+Shift+; on Mac)
4. Verify that semicolons are added to the appropriate lines

### 3. Test with C Files

1. Open the c_sample.c file or create a new C file
2. Add some code without semicolons, for example:

   ```c
   #include <stdio.h>

   int x = 5
   char* message = "Hello, world!"

   int main() {
       printf("%s\n", message)
       return 0
   }
   ```

3. Press Ctrl+Shift+; (or Cmd+Shift+; on Mac)
4. Verify that semicolons are added to the appropriate lines
5. Check the Debug Console in the original VS Code window for detailed logs

### 4. Test with C++ Files

1. Open the cpp_sample.cpp file or create a new C++ file
2. Add some code without semicolons, for example:

   ```cpp
   #include <iostream>

   int x = 5
   std::string message = "Hello, world!"

   int main() {
       std::cout << message << std::endl
       return 0
   }
   ```

3. Press Ctrl+Shift+; (or Cmd+Shift+; on Mac)
4. Verify that semicolons are added to the appropriate lines
5. Check the Debug Console in the original VS Code window for detailed logs

## Troubleshooting

If the extension doesn't work as expected, try the following:

### Check Language Detection

1. Look at the Debug Console logs to see what language ID is being detected
2. The extension will show a notification with the detected language
3. If the language is not detected correctly, try saving the file with the appropriate extension (.js, .c, .cpp)

### Try Command Palette

1. Instead of using the keyboard shortcut, try running the command from the Command Palette (Ctrl+Shift+P)
2. Search for "Insert Semicolons" and select it

### Check File Associations

1. Make sure VS Code recognizes the file types correctly
2. Look at the language mode indicator in the bottom-right corner of VS Code
3. If needed, click on it and select the appropriate language

### Run the Test Script

1. Open a terminal in the extension project directory
2. Run `node test-extension.js`
3. This will run a series of tests and log the results

## Common Issues and Solutions

### Issue: Extension doesn't detect C/C++ files correctly

Solution: Make sure the file has the correct extension (.c, .cpp, .h, .hpp) and is saved. The extension now forces language detection based on file extension.

### Issue: Semicolons are added in the wrong places

Solution: Check the Debug Console logs to see why the extension is adding semicolons to specific lines. You may need to adjust the rules in the shouldAddSemicolon function.

### Issue: Keyboard shortcut doesn't work

Solution: Try using the Command Palette (Ctrl+Shift+P) and search for "Insert Semicolons". If that works, check for keyboard shortcut conflicts in VS Code.

## Reporting Issues

If you encounter any issues that you can't resolve, please report them with the following information:

1. The language you're using (JavaScript, C, C++)
2. The file extension (.js, .c, .cpp, etc.)
3. A sample of the code that's not working correctly
4. The Debug Console logs (if available)
5. Any error messages that appear

## Running the Extension in Production

After testing, if you want to use the extension in your regular VS Code:

1. Package the extension: `npm run package`
2. Install the extension from the VSIX file:
   - In VS Code, go to Extensions view (Ctrl+Shift+X)
   - Click "..." > "Install from VSIX..."
   - Select the .vsix file that was created
