var CSS_WIDE_KEYWORD_PATTERN = /^(?:inherit|initial|revert|revert-layer|unset)$/;

// These keywords can only be a whole value, never one of many values in a shorthand
function isCssWideKeyword(value) {
  return CSS_WIDE_KEYWORD_PATTERN.test(value);
}

module.exports = isCssWideKeyword;
