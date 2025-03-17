function outerFunction() {
  const outerVariable = "I am from outer function";

  function innerFunction() {
    console.log(outerVariable); // Accessing outerVariable
  }
  return innerFunction;
}
const closure = outerFunction();
closure(); // Output: "I am from outer function"
