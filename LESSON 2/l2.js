// Activity 
/* 

I. 
1. Sum - valid
2. 10percent - invalid
3. Street no - invalid
4. #five - invalid
5. num1 - valid
6. if - invalid
7. studentno. - invalid
8. 2num - invalid
9. average_of_a_b - valid
10. product_of_x&y - invalid

*/ 

// II. 
// 1. 

let a = 5
let b = 4
document.write(`1. Arithmetic operation on two numbers: ${a}, ${b} <br>`)
document.write(`Sum: ${a + b}<br>`)
document.write(`Difference: ${a - b}<br>`)
document.write(`Product: ${a*b}<br>`)
document.write(`Quotient: ${a/b}<br>`)

// 2.
let n = 4
document.write(`2. Square of number ${n} is ${n*n}<br>`)

// 3. 
let score = Number(prompt("Enter quiz score: "))
let items = Number(prompt("Enter quiz total items: "))

document.write(`3. Grade: ${score} / ${items} = ${(score/items*100).toFixed(2)}%<br>`)

// 4. 
let totalScores = 0; 

let quizScore

for (i=0; i<5; i++) {
    quizScore = Number(prompt(`(#4) Enter quiz ${i+1} score: `))
    totalScores += quizScore
}

document.write(`4. Average score: ${(totalScores/5).toFixed(2)}<br>`)

// 5. 

let r = Number(prompt("Radius: "))
document.write(`5. Area: ${(Math.PI*r*r).toFixed(2)}<br>`)

// 6. 

let ft = Number(prompt("Feet value: "))
document.write(`6. ${ft}ft = ${ft*12}in<br>`)

// 7. 

let l = Number(prompt("Enter rectangle length: "))
let w = Number(prompt("Enter rectangle width: "))

document.write(`7. Perimeter of rectangle with length ${l} and width ${w} is ${2*l + 2*w}<br>`)

