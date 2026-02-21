const monthEL = document.getElementById("month")
const dayNameEL = document.getElementById("day-name")
const dayNumberEL = document.getElementById("day-number")
const yearEL = document.getElementById("year")

const date = new Date();
const month = date.getMonth()
monthEL.innerText  = date.toLocaleString("en", {
    month : "long"
})
dayNameEL.innerText = date.toLocaleString("en", {
    weekday : "long"
})
dayNumberEL.innerText = date.getDate()

yearEL.innerText = date.getFullYear()
// console.log(date.getDate())
// console.log(date.getMonth());
// console.log(date.getFullYear())