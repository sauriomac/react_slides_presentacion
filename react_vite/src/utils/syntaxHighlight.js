/**
 * Syntax Highlighting Utilities
 * Provides HTML escaping and code syntax highlighting
 */

/**
 * Escape HTML special characters to prevent XSS attacks
 * @param {string} text - Raw text to escape
 * @returns {string} HTML-safe text
 */
export const escapeHtml = (text) => {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, char => map[char]);
};

/**
 * Apply syntax highlighting to code strings
 * @param {string} str - Code string to highlight
 * @returns {string} HTML with highlight spans
 */
export const highlightCode = (str) => {
  if (!str) return str;

  // First escape the code
  let escaped = escapeHtml(str);

  // Keywords (magenta #ff00ff)
  escaped = escaped.replace(
    /\b(function|const|let|var|return|if|else|for|while|async|await|import|export|from|class|extends|new|this|super|try|catch|finally|throw|default)\b/g,
    '<span class="hljs-keyword">$1</span>'
  );

  // Strings - handle escaped quotes
  escaped = escaped.replace(
    /(&quot;|&#039;)([^]*?)(&quot;|&#039;)/g,
    '<span class="hljs-string">$1$2$3</span>'
  );

  // Numbers
  escaped = escaped.replace(
    /\b(\d+\.?\d*)\b/g,
    '<span class="hljs-number">$1</span>'
  );

  // Comments (// and /* */)
  escaped = escaped.replace(
    /\/\/.*?$/gm,
    '<span class="hljs-comment">$&</span>'
  );
  escaped = escaped.replace(
    /\/\*[\s\S]*?\*\//g,
    '<span class="hljs-comment">$&</span>'
  );

  // Function names before parenthesis
  escaped = escaped.replace(
    /([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,
    '<span class="hljs-function">$1</span>('
  );

  // JSX/HTML tags
  escaped = escaped.replace(
    /&lt;([/]?)([a-zA-Z][a-zA-Z0-9-]*)/g,
    '&lt;<span class="hljs-tag">$2</span>'
  );

  // Built-in objects and methods
  escaped = escaped.replace(
    /\b(document|window|console|Array|Object|String|Number|Boolean|Date|Math|JSON|useState|useEffect|useReducer|useContext|useCallback|useMemo|useRef|setItem|getItem|parse|stringify|addEventListener|removeEventListener)\b/g,
    '<span class="hljs-built_in">$1</span>'
  );

  // Variables and properties
  escaped = escaped.replace(
    /([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:/g,
    '<span class="hljs-attr">$1</span>:'
  );

  return escaped;
};
