let base = 7;

function calculateGrade(score) {
  console.log("Problem 1:");
  score = score * 10 + 5;
  let grade = " ";

  if (score >= 90 && score <= 100) {
    grade = "A";
  } else if (score >= 80 && score <= 89) {
    grade = "B";
  } else if (score >= 70 && score <= 79) {
    grade = "C";
  } else if (score >= 60 && score <= 69) {
    grade = "D";
  } else {
    grade = "F";
  }

  console.log("Base:", base);
  console.log("Score:", score);
  console.log("Grade:", grade);
}

function showStars(rows) {
  console.log("Problem 2:");
  rows += 2;
  for (let i = 1; i <= rows; i++) {
    let stars = "";
    for (let j = 1; j <= i; j++) {
      stars += "*";
    }
    console.log(stars);
  }
}

function isPrime(n) {
  console.log("Problem 3:");
  n += 10;
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) console.log("Not Prime");
  }

  console.log("Prime");
}

function multiplicationTable(n) {
  console.log("Problem 4: ");
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}

calculateGrade(base);
showStars(base);
isPrime(base);
multiplicationTable(base);
