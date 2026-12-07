// MEMMOZIE FOR JAVASCRIPT
/**
 * 
 *  const cache = {};
    return function factrial(n){
        console.log(`Value paramater N`, n)
        if(n in cache) return cache[n];
        if(n <= 1) return 1;
        const result = n * factrial(n - 1); // result 
        console.log(`Value Result`, result)
        cache[n] = result;  return result;
    }

}
const fact = memoizeFactorial();
console.log(fact(5))
 */


// example code leetcode
// function memoize(fn) {

//     const cache = {}
//     return function (...args) {
//         const key = JSON.stringify(...args)

//         if(key in cache) return cache[key]
//         const result = fn.apply(this, args)
//         cache[key] = result;

//     return result
//     }
// }




// Code me sendiri
// function memoize(fn) {
//     const cacheValue = {};
//     return function(...args){
//         const index = JSON.stringify(...args);

//         if(index in cacheValue) return cacheValue[index]

//         const PlusNumber = fn.apply(this, args);
//         cacheValue[index] = PlusNumber;
//         return PlusNumber
//     }
// }
function memoize(fn) {
    let cache = {}
    return function (...args) {
        const key = JSON.stringify(args);
        if(key in cache){
            return cache[key]
        }
        const result = fn(...args)
        cache[key] = result;
        return result
    }
}


let callCount = 0;
const memoizedFn = memoize(function (a, b) {
    callCount += 1;
    return a + b;
})
memoizedFn(2, 3) // 5
memoizedFn(2, 3) // 5
