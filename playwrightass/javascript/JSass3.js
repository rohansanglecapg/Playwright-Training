// Promises

let checkEven = new Promise((resolve, reject) => {
  let x = 3;
  if (x % 2 == 0) resolve("even number");
  else reject("not even number");
});

checkEven
  .then((message) => console.log(message))
  .catch((error) => console.log(error));
