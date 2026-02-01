/**
 * ============================================
 * 📅 DAY 1: What does HTML mean?
 * ============================================
 *
 * Today's exercises focus on understanding HTML structure
 * through JavaScript string manipulation and DOM concepts.
 *
 * Run this file: node day-01-html-meaning.js
 */

// ============================================
// 📝 EXERCISE 1: Generate HTML Structure
// ============================================
/**
 * Task: Create a function that generates a valid HTML5 document structure.
 *
 * This exercise helps you understand the basic structure of an HTML document
 * and practice template literals in JavaScript.
 *
 * Requirements:
 * - Include DOCTYPE declaration
 * - Include html tag with lang attribute
 * - Include head with meta charset and title
 * - Include body with content
 *
 * @param {string} title - The page title
 * @param {string} content - The body content
 * @returns {string} - Complete HTML document
 */

function generateHTMLStructure(title, content) {
  // YOUR CODE HERE
}

// Test Exercise 1:
console.log("=== Exercise 1: Generate HTML Structure ===");
console.log(generateHTMLStructure("My Page", "Hello World"));
console.log("");

// Expected output:
// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <title>My Page</title>
// </head>
// <body>
//   Hello World
// </body>
// </html>

// ============================================
// 📝 EXERCISE 2: Parse HTML Tags
// ============================================
/**
 * Task: Create a function that extracts all HTML tag names from a string.
 *
 * This helps you understand how browsers parse HTML.
 *
 * @param {string} html - HTML string
 * @returns {string[]} - Array of unique tag names (lowercase)
 *
 * Example:
 * parseHTMLTags("<div><p>Hello</p><span>World</span></div>")
 * Returns: ["div", "p", "span"]
 */

function parseHTMLTags(html) {
  // YOUR CODE HERE
  // Hint: Use regex to find patterns like <tagname or </tagname
}

// Test Exercise 2:
console.log("=== Exercise 2: Parse HTML Tags ===");
console.log(parseHTMLTags("<div><p>Hello</p><span>World</span></div>"));
// Expected: ["div", "p", "span"]
console.log(
  parseHTMLTags(
    "<html><head><title>Test</title></head><body><h1>Hi</h1></body></html>",
  ),
);
// Expected: ["html", "head", "title", "body", "h1"]
console.log("");

// ============================================
// 📝 EXERCISE 3: Validate HTML Structure
// ============================================
/**
 * Task: Create a function that checks if HTML has matching opening/closing tags.
 *
 * Simplified validation - checks if every opening tag has a closing tag.
 * (Real HTML validation is much more complex!)
 *
 * @param {string} html - HTML string
 * @returns {boolean} - true if tags are balanced
 *
 * Example:
 * validateHTML("<div><p>Hello</p></div>") → true
 * validateHTML("<div><p>Hello</div></p>") → false
 */

function validateHTML(html) {
  // YOUR CODE HERE
  // Hint: Use a stack (array) to track opening tags
  // When you find closing tag, check if it matches last opening tag
}

// Test Exercise 3:
console.log("=== Exercise 3: Validate HTML ===");
console.log(validateHTML("<div><p>Hello</p></div>")); // Expected: true
console.log(validateHTML("<div><p>Hello</div></p>")); // Expected: false
console.log(validateHTML("<div><span><a>Link</a></span></div>")); // Expected: true
console.log(validateHTML("<div><span></div></span>")); // Expected: false
console.log("");

// ============================================
// ✅ SOLUTIONS (Don't peek until you try!)
// ============================================
// Scroll down for solutions...
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

// ============================================
// 💡 SOLUTION 1: Generate HTML Structure
// ============================================

function generateHTMLStructureSolution(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
</head>
<body>
  ${content}
</body>
</html>`;
}

// ============================================
// 💡 SOLUTION 2: Parse HTML Tags
// ============================================

function parseHTMLTagsSolution(html) {
  // Regex explanation:
  // <\/?  - matches < or </
  // ([a-z][a-z0-9]*) - captures tag name (starts with letter, then letters/numbers)
  // [^>]* - matches any attributes
  // >     - matches closing >

  const tagRegex = /<\/?([a-z][a-z0-9]*)[^>]*>/gi;
  const tags = new Set();

  let match;
  while ((match = tagRegex.exec(html)) !== null) {
    tags.add(match[1].toLowerCase());
  }

  return Array.from(tags);
}

// ============================================
// 💡 SOLUTION 3: Validate HTML Structure
// ============================================

function validateHTMLSolution(html) {
  const stack = [];

  // Find all tags (opening and closing)
  const tagRegex = /<\/?([a-z][a-z0-9]*)[^>]*>/gi;

  let match;
  while ((match = tagRegex.exec(html)) !== null) {
    const fullMatch = match[0];
    const tagName = match[1].toLowerCase();

    // Skip self-closing tags
    if (fullMatch.endsWith("/>")) continue;

    // Check if opening or closing tag
    if (fullMatch.startsWith("</")) {
      // Closing tag
      if (stack.length === 0) return false;
      if (stack.pop() !== tagName) return false;
    } else {
      // Opening tag
      stack.push(tagName);
    }
  }

  return stack.length === 0;
}

// ============================================
// 🧪 Run Solutions to Verify
// ============================================

console.log("=== SOLUTIONS VERIFICATION ===");
console.log("");

console.log("Solution 1 - Generate HTML:");
console.log(generateHTMLStructureSolution("Test", "Content"));
console.log("");

console.log("Solution 2 - Parse Tags:");
console.log(parseHTMLTagsSolution("<div><p>Hello</p><span>World</span></div>"));
console.log("");

console.log("Solution 3 - Validate HTML:");
console.log("Valid:", validateHTMLSolution("<div><p>Hello</p></div>"));
console.log("Invalid:", validateHTMLSolution("<div><p>Hello</div></p>"));

// ============================================
// 🎯 BONUS CHALLENGE
// ============================================
/**
 * Bonus: Create a function that converts a nested object to HTML list
 *
 * Example:
 * const menu = {
 *   Home: "/",
 *   Products: {
 *     Laptops: "/laptops",
 *     Phones: "/phones"
 *   },
 *   About: "/about"
 * };
 *
 * objectToHTMLList(menu) should return:
 * <ul>
 *   <li>Home</li>
 *   <li>Products
 *     <ul>
 *       <li>Laptops</li>
 *       <li>Phones</li>
 *     </ul>
 *   </li>
 *   <li>About</li>
 * </ul>
 */

function objectToHTMLList(obj) {
  // YOUR BONUS CODE HERE
  // Hint: Use recursion!
}

// Bonus Solution:
function objectToHTMLListSolution(obj, indent = 0) {
  const spaces = "  ".repeat(indent);
  let html = `${spaces}<ul>\n`;

  for (const key in obj) {
    const value = obj[key];

    if (typeof value === "object") {
      html += `${spaces}  <li>${key}\n`;
      html += objectToHTMLListSolution(value, indent + 2);
      html += `${spaces}  </li>\n`;
    } else {
      html += `${spaces}  <li>${key}</li>\n`;
    }
  }

  html += `${spaces}</ul>\n`;
  return html;
}

console.log("");
console.log("=== BONUS CHALLENGE ===");
const menu = {
  Home: "/",
  Products: {
    Laptops: "/laptops",
    Phones: "/phones",
  },
  About: "/about",
};
console.log(objectToHTMLListSolution(menu));
