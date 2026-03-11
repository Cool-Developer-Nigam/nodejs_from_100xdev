console.log(new Promise(() => {})); 


// it is showing pending because it is not resolved or rejected

// the constructor of promise takes a function as an argument and that function takes two parameters resolve and reject which are used to resolve or reject the promise respectively.


const promise=new Promise((resolve,reject)=>{
    const a=1+1;    
    if(a===2){
        resolve('Success');
    }
    else{
        reject('Failed');
    }
});
promise.then((message)=>{
    console.log('This is in the then block '+message);
}).catch((message)=>{
    console.log('This is in the catch block '+message);
});

