function foreach(arr, callback) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;

  
}
let result = foreach([1,2,3,4,5], function(num) { return num*2; });     
console.log(result)



result = foreach([1,2,3,"v88", "training"], function(val) { 

    if(typeof(val) === 'number') { 

        return 0;

    }

    else {

        return val;

    }

});
console.log(result);


result = foreach([1,2,3,"hello"], function(val) { return typeof(val); });

console.log(result);