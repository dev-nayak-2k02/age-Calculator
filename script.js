let btn = document.querySelector("button");
let inp = document.querySelector("#dob");
btn.addEventListener("click", (event) => {
  let data = inp.value.split("-");
  document.body.querySelector('span').textContent = `${ageCalculator(data)}`
});

function ageCalculator(data) {
  //year,month,date
  let dateInp = Number(data[2]);
  let monthInp = Number(data[1]);
  let yearInp = Number(data[0]);

  const today = new Date();
  let date = today.getDate();
  let month = today.getMonth() + 1;
  let year = today.getFullYear();

  let age = year - yearInp;
  if (monthInp < month || (month === monthInp && date < dateInp)) {
    age--;
  }
  return age;
}
