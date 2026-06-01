/*function sum(a,b){
    return a+b
}
console.log(sum(4,5))*/

/*const sum = (a,b)=>{
    return a+b
}
console.log(sum(4,6))*/

/*const sum = (a,b)=>a+b
console.log(sum(2,7))*/

//Function to check prime no.
j=0
function isPrime(num){
    for(let i=1;i<=num;i++){
        if(num%i==0)
            j++
    }
    if(j==2){
        console.log(num,"Prime number")
    }
    else{
        console.log(num,"Not Prime")
    }
}
isPrime(4)   