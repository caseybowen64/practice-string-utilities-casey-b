//Define 3 functions to export: capitalize, reverse, contains a substring

//Capitalize Function
const capitalize = (str) => {
    try {
        if (str === "") {
            throw new Error("Empty String");
        }
        if (typeof(str) !== "string") {
            throw new Error("Not a string. Try entering a string.");
        }
        return str.toUpperCase();
    }
    catch (errors) {
        console.log(errors);
    }
    
}

//Testing:
//console.log(capitalize(""));

//Reverse String Function
//note - I'm not checking if a string contains a number, or is a number but in a string format. I'll return that number.
const reverseString = (str) => {
    try{
        if (str === "") {
            throw new Error("Empty String");
        }
        if (typeof(str) !== "string") {
            throw new Error("Not a string. Try entering a string.");
        }
        if (str.length===1) {
            return str;
        }
        return str[str.length-1] + reverseString(str.slice(0,-1));
    }

    catch (errors) {
        console.log(errors);
    }
}
//Testing
//console.log(reverseString("333"));

//Constians substring

const containsSubstring = (string, substring) => {
    
    try {
        //Error Handling
        string = string.toLowerCase();
        substring = substring.toLowerCase();
        if (string === "" || substring === "") {
            throw new Error("Please enter a valid string length");
        }
        if (typeof(string) !== "string" || typeof(substring) !== "string") {
            throw new Error("Not a string. Try entering a string.");
        }
        charArray1 = string.split('');
        charArray2 = substring.split('');
        let match = 0;
        //Main loops
        for (let i=0; i < charArray1.length-charArray2.length+1; i++) {
            match = 0;
            for (let j=0; j<charArray2.length; j++) {
                if(charArray1[i+j] == charArray2[j]) {
                    match++;
                    //console.log(i, j, match, charArray1[i+j], charArray2[j]);
                }
                else {
                    //console.log(i, j, match, charArray1[i+j], charArray2[j]);
                    break;
                }
            }
        if (match == charArray2.length) {
            return true;
        }
        }
        return false;
    }
    catch (errors) {
        console.log(errors);
    }
}

//Testing
// console.log(containsSubstring("haystack", "HAY"));
// console.log(containsSubstring("Apple", "Orange"));
// console.log(containsSubstring("", "Orange"));
// console.log(containsSubstring("Apple", 45));


/*
Pseudo-code for Substring:
- Break string and substring into arrays
- iterate through the first string
- compare each letter of the second string to that of the first string
- if you find a match, compare the second and so on until you've reached the end of the length of the second string
- once you've creached match = second string length, then break and return TRUE
- if you don't reach match = second string length, then return FALSE
*/

//Exporting

module.exports = {containsSubstring, capitalize, reverseString};