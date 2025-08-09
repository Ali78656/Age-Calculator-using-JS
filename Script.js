
  const dayInput = document.querySelector(".d");
  const monthInput = document.querySelector(".m");
  const yearInput = document.querySelector(".y");
  const resultElement = document.querySelector(".age-result");
  const btnE = document.querySelector(".btn");





  const calculateAge = () => {
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    // Basic validation
    if (!day || !month || !year || day <= 0 || month <= 0 || year <= 0) {
      resultElement.innerText =
        "Please enter valid values for day, month, and year.";
      return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();

    // Adjust if birth date hasn't occurred yet this year
    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age--;
    }

    // Display the result
    resultElement.innerText = `Your age is ${age} years.`;
  }

  // Event listener for the button
  btnE.addEventListener("click", calculateAge)
