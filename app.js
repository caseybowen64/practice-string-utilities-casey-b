const stringUtils = require('./stringUtils');

//Testing Capitalize
console.log(stringUtils.capitalize("hello"));
console.log(stringUtils.capitalize("HI"));
console.log(stringUtils.capitalize(45));
console.log(stringUtils.capitalize(""));

//Testing Reverse
console.log(stringUtils.reverseString("hello"));
console.log(stringUtils.reverseString(45));
console.log(stringUtils.reverseString(""));
console.log(stringUtils.reverseString("h"));


//Testing Substring
console.log(stringUtils.containsSubstring("haystack", "HAY"));
console.log(stringUtils.containsSubstring("haystack", "stack")); 
console.log(stringUtils.containsSubstring("haystack", "")); 
console.log(stringUtils.containsSubstring("haystack", 45)); 
console.log(stringUtils.containsSubstring("apple", "orange"));



