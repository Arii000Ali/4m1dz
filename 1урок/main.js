
let input = document.querySelector("input");
let result = document.querySelector("p");
  const emailRegex = /^\+996\d{3}\d{3}\d{3}$/;



input.addEventListener('input', () => {                               
    
    const value = input.value;
    if (emailRegex.test(value)) {                                                                                                                           // console.log("1 2 3 100".replace(/\d/g, "#"));                                                                               
        result.style.color = "black"
        result.textContent = "Valid email";
    } else {
        result.textContent = "Invalid email";
        result.style.color = "red"
    }
});











// let input = document.querySelector("input");
// let result = document.querySelector("p");
// const emailRegex = /^[\w.-]+@[a-z]+\.[a-z]{2,}$/i;

// input.addEventListener('input', () => {
//     const value = input.value;
//     if (emailRegex.test(value)) {
//         result.style.color = "black"
//         result.textContent = "Valid email";
//     } else {
//         result.textContent = "Invalid email";
//         result.style.color = "red"
//     }
// });






// console.log(emailRegex.test("aidosov70@gmail.com"));



















// console.log(/a.c/.test("a/c")); // должен быть любой один символ
// console.log(/^Hello/.test("Hello world")); // проверяет, начинается ли строка с Hello
// console.log(/Hello world$/.test("Hello world")); // проверяет, заканчивается ли строка на world

// console.log(/go*/);
// console.log(/go*/.exec("gooooooal")); // * проверяет, неограниченное количество перед g



// console.log(/go+/.exec("gooooo")); // проверяет, на наличие хотя-бы одного символа о

// console.log(/colou?r/.exec("colour")); // ? означает, что u может быть, но необязательна.

// console.log(/a{0,6}/.exec("aaaaaaaa")); // от 0 до 6

// console.log(/[aeiou]/g.exec ("Hellou")); // находит гласные буквы

// console.log("12345abc".match(/[^0-9]/g))

// console.log("abc123".match(/\d/g));
//  console.log("hello_123!".match(/\w/g)); // находит буквы, цифры и _
 
// console.log("a b\tc\nd".match(/\s/g));

// console.log("a b\tc\nd");










// const regex1 = new RegExp("abc");
// const regex2 = /abc/g;
// console.log(regex2.test("abcgf"));
// console.log("abcgf abc".matchAll(regex2));


// const str = "abcgfabc";
// for (const i of str.matchAll(/abc/g)) {
//     console.log(i);
    
// }
// console.log(/\d+/.exec("Цена 120$"));


// console.log('i love JS'.replace(/JS/, "JavaScript"));
// console.log("1 2 3 100".replace(/\d/g, "#"));

// console.log("a, b;c.d d".split (/[,;. ]/));


