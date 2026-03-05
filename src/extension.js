const vscode = require("vscode");

/**
 * Analyzes a line of code to determine if a semicolon should be added
 * @param {string} line - The line of code to analyze
 * @param {string} languageId - The language ID (javascript, c, cpp)
 * @returns {boolean} - Whether a semicolon should be added
 */
function shouldAddSemicolon(line, languageId) {
  try {
    // Trim whitespace from the end of the line
    const trimmedLine = line.trimEnd();

    // Debug log
    console.log(
      `Analyzing line: "${trimmedLine}" with language: ${languageId}`
    );

    // If the line is empty or already ends with a semicolon, don't add one
    if (trimmedLine.length === 0 || trimmedLine.endsWith(";")) {
      console.log("Line is empty or already ends with semicolon");
      return false;
    }

    // Common rules for all languages

    // Don't add semicolons to comment-only lines
    if (
      trimmedLine.startsWith("//") ||
      (trimmedLine.startsWith("/*") && trimmedLine.endsWith("*/"))
    ) {
      console.log("Line is a comment");
      return false;
    }

    // Language-specific rules
    if (languageId === "javascript" || languageId === "typescript") {
      // JavaScript/TypeScript specific rules

      // Don't add semicolons after lines that end with these characters
      const noSemicolonAfter = ["{", "}", "[", "]", "(", ":", "?", ";"];
      if (noSemicolonAfter.some((char) => trimmedLine.endsWith(char))) {
        console.log(
          `Line ends with ${trimmedLine.slice(-1)} - no semicolon needed`
        );
        return false;
      }

      // Don't add semicolons after lines that start with specific keywords
      const lineStartsWithKeyword =
        /^\s*(if|for|while|switch|function|class|import|export|return)\b/.test(
          trimmedLine
        );
      if (lineStartsWithKeyword && !trimmedLine.includes("=>")) {
        // Special case for arrow functions
        console.log("Line starts with a keyword - no semicolon needed");
        return false;
      }

      // Don't add semicolons to lines that are part of a multi-line statement
      if (
        trimmedLine.endsWith(".") ||
        trimmedLine.endsWith(",") ||
        trimmedLine.endsWith("&&") ||
        trimmedLine.endsWith("||") ||
        trimmedLine.endsWith("??") ||
        trimmedLine.endsWith("\\")
      ) {
        console.log(
          "Line is part of a multi-line statement - no semicolon needed"
        );
        return false;
      }

      // Don't add semicolons to lines that are part of template literals
      const backtickCount = (trimmedLine.match(/`/g) || []).length;
      if (backtickCount % 2 !== 0) {
        console.log("Line is part of a template literal - no semicolon needed");
        return false
      }

      console.log("JavaScript/TypeScript line should get a semicolon");
    } else if (languageId === "c" || languageId === "cpp") {
      console.log("Applying C/C++ specific rules");

      // C/C++ specific rules

      // Don't add semicolons after lines that end with these characters
      const noSemicolonAfter = ["{", "}", "#", ":", "?", ";"];
      if (noSemicolonAfter.some((char) => trimmedLine.endsWith(char))) {
        console.log(
          `Line ends with a character that doesn't need semicolon: ${trimmedLine.slice(
            -1
          )}`
        );
        return false;
      }

      // Don't add semicolons to preprocessor directives
      if (trimmedLine.startsWith("#")) {
        console.log("Line is a preprocessor directive");
        return false;
      }

      // Don't add semicolons after lines that start with specific keywords that don't need semicolons
      const lineStartsWithKeyword =
        /^\s*(if|for|while|switch|else|do|try|catch)\b/.test(trimmedLine);
      if (
        lineStartsWithKeyword &&
        !trimmedLine.includes("{") &&
        !trimmedLine.includes(";")
      ) {
        console.log("Line starts with a control flow keyword");
        return false;
      }

      // Don't add semicolons to struct/class/enum declarations that end with a closing brace
      if (
        /^\s*(struct|class|enum|union)/.test(trimmedLine) &&
        trimmedLine.endsWith("}")
      ) {
        console.log("Line is a struct/class/enum declaration ending with }");
        return false;
      }

      // Don't add semicolons to function declarations/definitions that don't have a body yet
      if (/^\s*\w+\s+\w+\s*\([^)]*\)\s*$/.test(trimmedLine)) {
        console.log("Line is a function declaration without body");
        return false;
      }

      // Don't add semicolons to function prototypes that already end with )
      if (
        /^\s*\w+\s+\w+\s*\([^{]*\)\s*$/.test(trimmedLine) &&
        !trimmedLine.includes("{")
      ) {
        console.log("Line is a function prototype");
        return false;
      }

      // Don't add semicolons to include statements
      if (/^\s*#include/.test(trimmedLine)) {
        console.log("Line is an include statement");
        return false;
      }

      // Don't add semicolons to typedef statements that don't end with a variable name
      if (/^\s*typedef\s+.*\s+\w+$/.test(trimmedLine)) {
        console.log("Line is a typedef statement that needs a semicolon");
        return true;
      }

      // Don't add semicolons to lines that are just closing a block
      if (trimmedLine.trim() === "}") {
        console.log("Line is just a closing brace");
        return false;
      }

      console.log("C/C++ line should get a semicolon");
      return true;
    }
  } catch (error) {
    console.error(`Error in shouldAddSemicolon: ${error.message}`);
    // Default to not adding a semicolon in case of error
    return false;
  }

  // If we reach here, apply default rules based on language

  // For C/C++ files, we'll be more aggressive with semicolon insertion
  // since semicolons are more commonly required
  if (languageId === "c" || languageId === "cpp") {
    console.log("Default case for C/C++: adding semicolon");
    return true;
  }

  // For JavaScript/TypeScript, we'll be more conservative
  if (languageId === "javascript" || languageId === "typescript") {
    console.log("Default case for JS/TS: adding semicolon");
    return true;
  }

  // If we can't determine the language, default to adding a semicolon
  console.log("Unknown language, defaulting to adding semicolon");
  return true;
}

/**
 * Inserts semicolons at appropriate positions in the active editor
 */
function insertSemicolons() {
  try {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showInformationMessage("No editor is active");
      return;
    }

    // Get file information
    const document = editor.document;
    const fileName = document.fileName;
    const fileExtension = fileName.substring(fileName.lastIndexOf("."));

    // Show file information
    vscode.window.showInformationMessage(`Processing file: ${fileName}`);
    console.log(`File path: ${fileName}`);
    console.log(`File extension: ${fileExtension}`);

    // Force language ID based on file extension
    let languageId = document.languageId;
    console.log(`Original language ID from VS Code: ${languageId}`);

    // Force language ID based on file extension
    if (fileExtension === ".c") {
      languageId = "c";
      console.log('Forcing language ID to "c" based on file extension');
    } else if (
      fileExtension === ".cpp" ||
      fileExtension === ".cc" ||
      fileExtension === ".cxx"
    ) {
      languageId = "cpp";
      console.log('Forcing language ID to "cpp" based on file extension');
    } else if (fileExtension === ".h" || fileExtension === ".hpp") {
      languageId = "c"; // Default to C for header files
      console.log('Forcing language ID to "c" for header file');
    } else if (fileExtension === ".js") {
      languageId = "javascript";
      console.log(
        'Forcing language ID to "javascript" based on file extension'
      );
    } else if (fileExtension === ".ts") {
      languageId = "typescript";
      console.log(
        'Forcing language ID to "typescript" based on file extension'
      );
    }

    // Define supported languages
    const supportedLanguages = ["javascript", "typescript", "c", "cpp"];

    // Check if language is supported
    if (!supportedLanguages.includes(languageId)) {
      const errorMessage = `Unsupported language: ${languageId}. This command only works with JavaScript, TypeScript, C, and C++ files.`;
      vscode.window.showErrorMessage(errorMessage);
      console.log(errorMessage);
      return;
    }

    // Log the final language ID for debugging
    console.log(`Processing file with language ID: ${languageId}`);
    vscode.window.showInformationMessage(
      `Processing as ${languageId.toUpperCase()} file`
    );

    const edits = [];
    let semicolonsAdded = 0;
    let linesProcessed = 0;

    // Process each line in the document
    for (let i = 0; i < document.lineCount; i++) {
      try {
        linesProcessed++;
        const line = document.lineAt(i);
        const lineText = line.text;

        // Log every 10th line for debugging
        if (i % 10 === 0) {
          console.log(`Processing line ${i}: "${lineText}"`);
        }

        const shouldAdd = shouldAddSemicolon(lineText, languageId);
        if (shouldAdd) {
          // Create an edit to add a semicolon at the end of the line
          const position = new vscode.Position(i, line.text.length);
          edits.push(vscode.TextEdit.insert(position, ";"));
          semicolonsAdded++;
          console.log(`Line ${i}: Adding semicolon to "${lineText}"`);
        }
      } catch (lineError) {
        console.error(`Error processing line ${i}: ${lineError.message}`);
        vscode.window.showErrorMessage(
          `Error processing line ${i}: ${lineError.message}`
        );
      }
    }

    console.log(
      `Processed ${linesProcessed} lines, found ${semicolonsAdded} lines needing semicolons`
    );

    // Apply all edits in a single edit operation
    if (edits.length > 0) {
      const workspaceEdit = new vscode.WorkspaceEdit();
      workspaceEdit.set(document.uri, edits);

      vscode.workspace
        .applyEdit(workspaceEdit)
        .then((success) => {
          if (success) {
            vscode.window.showInformationMessage(
              `Added ${semicolonsAdded} semicolons`
            );
            console.log(`Successfully added ${semicolonsAdded} semicolons`);
          } else {
            const errorMessage = "Failed to apply edits";
            vscode.window.showErrorMessage(errorMessage);
            console.error(errorMessage);
          }
        })
        .catch((error) => {
          const errorMessage = `Error applying edits: ${error.message}`;
          vscode.window.showErrorMessage(errorMessage);
          console.error(errorMessage);
        });
    } else {
      vscode.window.showInformationMessage("No semicolons needed");
      console.log("No semicolons needed");
    }
  } catch (error) {
    const errorMessage = `Error in insertSemicolons: ${error.message}`;
    vscode.window.showErrorMessage(errorMessage);
    console.error(errorMessage);
    console.error(error.stack);
  }
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  console.log("Auto Generate Semicolon extension is now active");

  // Show activation message
  vscode.window.showInformationMessage(
    "Auto Generate Semicolon extension is now active. Press Shift+S to add semicolons."
  );

  // Log supported languages
  console.log("Supported languages: JavaScript, TypeScript, C, C++");

  // Register the command to insert semicolons
  let disposable = vscode.commands.registerCommand(
    "auto-generate-semicolon.insertSemicolons",
    insertSemicolons
  );

  context.subscriptions.push(disposable);

  // Log extension information
  console.log("Extension registered successfully");
  console.log("Command: auto-generate-semicolon.insertSemicolons");
  console.log("Shortcut: Shift+S");
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
}; // Extension code
