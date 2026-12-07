// let btn = document.querySelector('button');
// let inp = document.querySelector('#dob');


// btn.addEventListener('click', (event)=>{
//     console.dir(inp.value)
// })

// function ageCalculator(){
//     const today = new Date();
//     let age = Date.now();
// }



let obj = {
  age: 12,
  name: 'devPrasanna'
};
function show(city){
  console.log(this.age, this.name, city);
}
show.call(obj, 'Delhi');