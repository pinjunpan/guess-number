const answer = Math.floor(Math.random() * 100) + 1

let min = 1
let max = 100
let guess = Math.floor(Math.random() * 100) + 1
let count = 1

console.log(`答案是${answer}`)

function getResult() {
  //10回合以內猜中答案
  while (count <= 10) {
    //猜值取中間值
    guess = Math.floor((max + min) / 2)

    //猜值等於答案
    if (guess === answer) {
      console.log(`第${count}回合，您猜${guess}，答對了`)
      break

      //猜值大於答案  
    } else if (guess > answer) {
      console.log(`第${count}回合，您猜${guess}，太大了`)
      max = guess - 1    //max重新賦值
      console.log(guess)
      console.log(min)

      //猜值小於答案
    } else {
      console.log(`第${count}回合，您猜${guess}，太小了`)
      min = guess + 1   //min重新賦值
      console.log(guess)
      console.log(max)

    }

    count++
  }
}

getResult()
