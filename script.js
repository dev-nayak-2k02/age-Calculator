// let btn = document.querySelector('button');
// let inp = document.querySelector('#dob');

// btn.addEventListener('click', (event)=>{
//     console.dir(inp.value)
// })

// function ageCalculator(){
//     const today = new Date();
//     let age = Date.now();
// }












function profileLekarAo(username, fnc) {
    setTimeout(() => {
        fnc({ username, age: 23, id: 1143, email: 'huihui@hui' })
    }, 2000);
}

function idLekarAao(id, fnc) {
    setTimeout(() => {
        fnc({ _id: id, posts: ['hey', 'hello', 'kaiseHo'] })
    }, 2000);
}

function savedPostsNikalo(posts, fnc2) {
    setTimeout(() => {
        fnc2({ posts: posts, savedPosts:[1,2,3,4,5,6,7,8]})
    }, 2000);
}

profileLekarAo('harsh', function (data) {
    console.log(data)
    idLekarAao(data.id, function (data2) {
        console.log(data2);
        savedPostsNikalo(data2.posts, function (data3){
            console.log(data3)
        })
    })
})
