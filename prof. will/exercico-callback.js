
console.log("Raiz: " + Math.sqrt(64));

function calculadora(num1,num2,callback){
    return callback(num1,num2)
}
const somar = (num1,num2) => num1 + num2
const subtrair = (num1,num2) => num1 - num2
const multiplicar = (num1,num2) => num1 * num2  
const dividir = (num1,num2) => num1 / num2  
const restoDaDivisao = (num1,num2) => num1 % num2  
const exponenciacao = (num1,num2) => num1 ** num2  
const raizQuadra = (num1,num2) => Math.sqrt(num1);


console.log(calculadora(10,2,somar))
console.log(calculadora(10,2,subtrair)) 
console.log(calculadora(10,2,multiplicar)) 
console.log(calculadora(10,2,dividir))
console.log(calculadora(10,2,restoDaDivisao))
console.log(calculadora(10,2,exponenciacao))