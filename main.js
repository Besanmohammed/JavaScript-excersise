// 1.Swap Two Variables
let a = 5;
let b = 6;
[a, b] = [b, a];
console.log(`${a} ${b}`);


// 2.Check if a Number is Odd or Even
function oddOrEven(number) {
    if (number % 2 == 0)
    {
        return "Number is even";
    }
    return "Number is odd";
}
console.log(oddOrEven(30));


// 3.Factorial of a Number
function factorialt(num) {
    let x = 1;
    for (let i = 1; i <= num; i++) 
    {
        x *= i;
    }
    return x;
}
console.log(factorialt(4));


// 4.Palindrome Check
function palindrome(word) {
    let reverse = "";
    for (let i = word.length - 1; i >= 0; i--) 
    {
        reverse += word[i];
    }
    if (reverse == word) 
    {
        return "Palindrome";
    } 
    else 
    {
        return "Not Palindrome";
    }
}
let word1 = "level";
console.log(palindrome(word1),":", word1);


// 5.Find the Largest of Three Numbers
function largestNum(num1, num2, num3){
    if(num1>= num2 && num1 >= num3)
    {
        return num1;
    } 
    else if (num2 >= num1 && num2 >= num3 )
    {
        return num2;
    }
    else 
    {
        return num3
    }
}
const number = largestNum(11, 3, 5)
console.log("Largest number:", number)


// 6.Fibonacci Sequence
function fibonacci(num) {
    if (num == 1)
        return 0;
    if (num == 2)
        return 1;
    return fibonacci(num - 1) + fibonacci(num - 2);
}
console.log("Fibonacci:", fibonacci(4));


// 7.Sum od digits
function sumDigits(num){
    let str = num.toString();
    let sum = 0;
    for(let i = 0; i < str.length; i++){
        sum += Number(str[i]);
    }
    return sum;
}
console.log("Sum of digits:", sumDigits(112539)); 


// 8.Check prime number
function checkPrime(number){
    if(number <= 1)
    {
        return console.log("Not prime");
    }
    for(let i = 2; i <= number - 1; i++ )
    {
        if (number % i ==0 )
        {
            return console.log("Not prime");
        }
    }
    console.log("Prime")
}
checkPrime(7);


// 9.Reverse a String
function strRverse(str){
    let reverse = "";
    for(let i = str.length - 1; i >= 0; i--){
        reverse += str[i];
    }
    return reverse;
}
console.log("Reverse a string:", strRverse("Hello"));


// 10.Find the Factorial of a Number Using a Loop
function factorial(num){
    let fact = 1;
    for(let i = 1; i <= num; i++){
        fact *= i;
    }
    return fact;
}
console.log("Factorial of number:", factorial(2))


// 11.Find the GCD of Two Numbers
function Gcd(a,b){
    min_num = Math.min(a,b)
    for(let i = min_num; i >= 1; i--){
        if(a % i === 0 && b % i === 0)
            return i;
    }
}
console.log("GCD:", Gcd(12,8));


// 12.Check if a Number is Perfect
function perfectNum(a){
    let sum = 0;
    for(let i = 1; i < a; i++){
        if (a % i == 0){
            sum += i;
        }
    }
    if (sum === a){
        return true;
    } else{
        return false;
    }
}
console.log("Number is perfect:", perfectNum(28));


// 13.Find the LCM of Two Numbers
function LcmNum(num1, num2){
    maxnum = Math.max(num1, num2);
    for(let i = maxnum; i <= num1 * num2; i++){
        if(i % num1 === 0 && i % num2 === 0){
            return i;
        }
    }
}
console.log("LCM:", LcmNum(6,4));


//14. Remove Duplicates from an Array
function removeArray(arr){
    let array1 = [];
    for(let i = 0; i < arr.length; i++){
        let foundnum = false;

        for(let j = 0; j < array1.length; j++){
            if(arr[i] === array1[j]){
                foundnum = true;
                break;
            }
        }
        if (foundnum == false){
            array1.push(arr[i])
        }
    }
    return array1;
}
console.log("ARRAY:", removeArray([2,3,5,3,5,11,9,11]))


// 15.Sum of Elements in an Array
function sumArray(arr){
    let sum = 0;
    for(let i= 0; i < arr.length; i++){
        sum += arr[i]
    }
    return sum;
}
console.log("Sum of array:", sumArray([2,3,5,11,1]));


//16. Find the Maximum Number in an Array
function maxNumArr(arr){
    let maxNum = arr[0];
    for(let i = 1; i < arr.length; i++){
        if(arr[i] > maxNum){
            maxNum = arr[i];
        }
    }
    return maxNum;
}
console.log("Maximum Number in an Array:", maxNumArr([8,9,10,7,2]));


//17. Find the Minimum Number in an Array
function minNumArr(arr){
    let minNum = arr[0];
    for(let i = 1; i < arr.length; i++){
        if(arr[i] < minNum){
            minNum = arr[i];
        }
    }
    return minNum;
}
console.log("Minimun Number in an Array:", minNumArr([8,9,10,7,2]));


// 18.Find the Common Elements Between Two Arrays
function commonArr(arr1, arr2){
    let itemCommon = [];
    for(let i =0; i < arr1.length; i++){
        for(let j = 0; j < arr2.length; j++){
            if(arr1[i] === arr2[j]){
                let foundItem = false;
                for(let y = 0; y < itemCommon.length; y++){
                    if(itemCommon[y] === arr1[i]){
                        foundItem = true;
                        break;
                }
            }
            if (foundItem == false){
                itemCommon.push(arr1[i]);
            }
            }
        }
    }
    return itemCommon;
}
console.log("Common Array item:", commonArr([1,2,3,4,5],[3,4,5,6,7]));


// 19.Count the Occurrences of a Value in an Array
function countItem(arr, value){
    let count = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === value){
            count++;
        }
    }
    return count;
}
console.log("Count item in array",countItem([100, 200, 300, 400, 500, 100], 100));


// 20.Find the Index of an Element in an Array
function indexElement(arr, music){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] == music){
            return i;
        }
    }
    return "Not found";
}
console.log("Index element:", indexElement(["song1", "song2", "song3", "song4", "song5"], "song2"));


// 21.Sort an Array in Ascending Order
function sortArray(arr){
    for(let i = 0; i < arr.length - 1; i++){
        let minIndex = i;
        for(let j = i + 1; j < arr.length; j++){
            if(arr[j] < arr[minIndex]){
                minIndex = j;
            }
        }
        if( minIndex !== i){
            let swap = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = swap;
        }
    }
    return arr;
}
console.log("Sort of array:", sortArray([5,3,6,11,2]));


// 22.Convert a String to an Array
function convertArray(str){
    let arr = [];
    for(let i = 0; i < str.length; i++){
        arr.push(str[i]);
    }
    return arr;
}
console.log("Convert a string to array:", convertArray("Hello"))


// 23.Join an Array into a String
function joinArray(arr){
    let word = "";
    for(let i = 0; i < arr.length; i++){
        word += arr[i];
    }
    return word;
}
console.log("Join an array into a string:", joinArray(['H', 'e', 'l', 'l', 'o']));


// 24.Find the Length of a String
function lengthString(str){
    let arr = str.split('');
    let count = 0;
    for(let i = 0; arr[i] !== undefined; i++){
        count++;
    }
    return count;
}
console.log("Length of a string:", lengthString("Hello"));


// 25.Convert a String to Uppercase
function strUppercase(str){
    let text = "";
    for(let i = 0; i < str.length; i++){
        let charCode = str.charCodeAt(i);
        if(charCode >= 97 && charCode <= 122){
            text += String.fromCharCode(charCode - 32);
        }else{
        text += str[i];
    }
    }
    return text;
}
console.log("to Uppercase:", strUppercase("heLlo"));


// 26.Convert a String to Lowercase
function strLowercase(str) {
    let text = "";
    for (let i = 0; i < str.length; i++){
    let charCode = str.charCodeAt(i);
    if (charCode >= 65 && charCode <= 90){
        text += String.fromCharCode(charCode + 32);
    }else{
        text += str[i];
    }
    }
    return text;
}
console.log("to Lowercase:", strLowercase("lAPToP"));


// 27.Check if a String Contains a Substring
function checkSubstring(text, word){
    for(let i = 0; i < text.length; i++){
        let check = true;
        for(let j = 0; j < word.length; j++){
            if(text[i + j] !== word[j]){
                check = false;
                break;
            }
        }
        if(check){
            return true;
        }
    }
    return false;
}
console.log("String Contains a Substring:", checkSubstring("Hello World", "World"));


// 28.Remove Whitespace from a String
function removeSpace(str){
    let star = 0;
    let end = 0;
    for(let i = 0; i < str.length; i++){
        if(str[i] !== " "){
            star = i;
            break;
        }
    }
    for(let i = str.length - 1; i >= 0; i--){
        if(str[i] !== " "){
            end = i;
            break;
        }
    }
    let stringWithoutSpace = [];
    for(let i = star; i <= end; i++){
        stringWithoutSpace.push(str[i]);
    }
    return stringWithoutSpace.join('');
}
console.log("String without space:", removeSpace("    Hello "))


// 29.Get the Character at a Specific Index in a String
function charIndex(str, index){
    let indexResult = '';
    for(let i = 0; i < str.length; i++){
        if(i === index){
            indexResult = str[i];
            break;
        }
    }
    if(indexResult === ''){
        return "Nothing"
    }
    return indexResult;
}
console.log("Character at a Specific Index:", charIndex("Hello", 1));


// 30.Check if a String Starts with a Specific Substring
function specificStart(email, substr){
    if(substr.length > email.length){
        return false;
    }
    for(let i = 0; i < substr.length; i++){
        if (email[i] !== substr[i]){
            return false;
        }
    }
    return true;
}
console.log("String Starts with a Specific Substring(user@)", specificStart("user@gmail.com", "user@"));


// 31.Check if a String Ends with a Specific Substring
function strEnd(str, speSub){
    for(let i = 1; i <= speSub.length; i++){
        if(str[str.length - i] !== speSub[speSub.length - i]){
            return false;
        }
    }
    return true;
}
console.log("String Ends with a Specific Substring", strEnd("photo.jpg",".jpg")); 


// 32.Extract a Substring from a String
function previewMessage(message, lenChar){
    let resultPreview = '';
    for(let i = 0; i < lenChar; i++){
        resultPreview += message[i];
    }
    return resultPreview;
}
console.log("Substring from a String:", previewMessage("Hello, how are you?", 5)); 


// 33.Create a Countdown Timer
function countdown(seconds) {
  for (let i = seconds; i >= 0; i--) {
    console.log("Countdown Timer", i);
  }
}
countdown(10);


// 34.Random Number Between Two Values
function randomNumber(min, max){
    let num;
    while(true){
        num = Math.floor(Math.random() * 1000);
        if(num >= min &&  num <= max){
            return num;
        }
    }
}
console.log("Random number", randomNumber(1,6));


// 35.Convert a Number to a String
function convertToString(num){
    return num.toString();
}
console.log("Convert a Number to a String:", typeof convertToString(16), convertToString(16))


// 36.Convert a String to a Number
function toNumber(num){
    return Number(num)
}
console.log("Convert a String to a Number:", typeof toNumber("123456789"), toNumber("123456789"));

// 37.Get the Current Date and Time
function dateTime() {
    let now = new Date();
    return now;
}
console.log("The user logged in at the time:", dateTime());


// 38.Get the Day of the Week
function dayWeek(){
    let now = new Date();
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[now.getDay()];
}
console.log("today is:", dayWeek())


// 39.Check if an Array Contains a Specific Element
function containSpecElement(arr, element){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] == element){
            return element;
        }
    }
    return "not found";
}
let array_elements = [100, 200, 300, 500, 900];
let elementSpec = 200;
console.log("Array Contains a Specific Element:", containSpecElement(array_elements, elementSpec));


// 40.Find the Length of an Array
function array(product){
    return product.length;
}
let x = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
console.log("Array length: ", array(x))





















