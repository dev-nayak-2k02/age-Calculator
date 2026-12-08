// let btn = document.querySelector('button');
// let inp = document.querySelector('#dob');

// btn.addEventListener('click', (event)=>{
//     console.dir(inp.value)
// })

// function ageCalculator(){
//     const today = new Date();
//     let age = Date.now();
// }













fetch('https://randomuser.me/api/')
.then(data =>{
    return data.json();
})
.then((data)=>{
    console.log(data.results[0].name.first);
})
.catch((err)=>{
    console.log(err)
})