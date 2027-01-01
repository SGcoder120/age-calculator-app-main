let dayResultElem = document.querySelector(".result-number-dd");
let monthResultElem = document.querySelector(".result-number-mm");
let yearResultElem = document.querySelector(".result-number-yyyy");

let dayInputElem = document.querySelector(".day-input");
let monthInputElem = document.querySelector(".month-input");
let yearInputElem = document.querySelector(".year-input");

let formElem = document.querySelector("form");

function differenceFromNow(startDate) {
  const start = Temporal.PlainDate.from(startDate);
  const end = Temporal.Now.plainDateISO();
  const diff = end.since(start, {
    largestUnit: "years",
    smallestUnit: "days"
  });
  return { years: diff.years, months: diff.months, days: diff.days };
}

function zfill(num, width) {
  let str = String(num);
  if (str[0] === '-') {
    return '-' + str.slice(1).padStart(width - 1, '0');
  }
  return str.padStart(width, '0');
}

function validateDate() {
  let day = Number(dayInputElem.value);
  let month = Number(monthInputElem.value);
  let year = Number(yearInputElem.value);

  let errorElem = document.querySelector(".error-yyyy");
  let labelElem = document.querySelector("label[for='year-input']");
  yearInputElem.setCustomValidity("");

  errorElem.textContent = "";
  errorElem.style.color = "";
  labelElem.style.color = "hsl(0, 1%, 44%)";

  if (
    !dayInputElem.validity.valid ||
    !monthInputElem.validity.valid ||
    !yearInputElem.validity.valid ||
    !dayInputElem.value ||
    !monthInputElem.value ||
    !yearInputElem.value
  ) {
    return;
  }

  let inputDate;

  try {
    inputDate = Temporal.PlainDate.from(
      { year, month, day },
      { overflow: "reject" }
    );
  } catch {
    yearInputElem.setCustomValidity("Date must be valid.");
    errorElem.textContent = "Date must be valid.";
    errorElem.style.color = "hsl(0, 100%, 67%)";
    labelElem.style.color = "hsl(0, 100%, 67%)";
    return;
  }

  let today = Temporal.Now.plainDateISO();
  if (Temporal.PlainDate.compare(inputDate, today) > 0) {
    yearInputElem.setCustomValidity("Date must be in the past.");
    errorElem.textContent = "Date must be in the past.";
    errorElem.style.color = "hsl(0, 100%, 67%)";
    labelElem.style.color = "hsl(0, 100%, 67%)";
  }
}

dayInputElem.addEventListener("input", validateDate);
monthInputElem.addEventListener("input", validateDate);
yearInputElem.addEventListener("input", validateDate);

formElem.addEventListener("submit", (event) => {
  event.preventDefault();
  validateDate();

  if (!formElem.checkValidity()) {
    formElem.reportValidity();
    return;
  }

  let result = differenceFromNow(`${zfill(yearInputElem.value, 4)}-${zfill(monthInputElem.value, 2)}-${zfill(dayInputElem.value, 2)}`);
  console.log(result);

  dayResultElem.textContent = result.days;
  monthResultElem.textContent = result.months;
  yearResultElem.textContent = result.years;
});

dayInputElem.addEventListener("invalid", () => {
  document.querySelector(".error-dd").textContent = "Day must be valid.";
  document.querySelector(".error-dd").style.color = "hsl(0, 100%, 67%)";
  document.querySelector("label[for='day-input']").style.color = "hsl(0, 100%, 67%)";
  document.querySelector("label[for='day-input']").style.borderColor = "hsl(0, 100%, 67%)";
});

dayInputElem.addEventListener("input", () => {
  if (dayInputElem.validity.valid) {
    document.querySelector(".error-dd").textContent = "";
    document.querySelector(".error-dd").style.color = "";
    document.querySelector("label[for='day-input'").style.color = "hsl(0, 1%, 44%)";
  }
});

monthInputElem.addEventListener("invalid", () => {
  document.querySelector(".error-mm").textContent = "Month must be valid.";
  document.querySelector(".error-mm").style.color = "hsl(0, 100%, 67%)";
  document.querySelector("label[for='month-input']").style.color = "hsl(0, 100%, 67%)";
});

monthInputElem.addEventListener("input", () => {
  if (monthInputElem.validity.valid) {
    document.querySelector(".error-mm").textContent = "";
    document.querySelector(".error-mm").style.color = "";
    document.querySelector("label[for='month-input'").style.color = "hsl(0, 1%, 44%)";
  }
});

yearInputElem.addEventListener("invalid", () => {
  document.querySelector(".error-yyyy").textContent = "Year must be valid.";
  document.querySelector(".error-yyyy").style.color = "hsl(0, 100%, 67%)";
  document.querySelector("label[for='year-input']").style.color = "hsl(0, 100%, 67%)";
});

yearInputElem.addEventListener("input", () => {
  if (yearInputElem.validity.valid) {
    document.querySelector(".error-yyyy").textContent = "";
    document.querySelector(".error-yyyy").style.color = "";
    document.querySelector("label[for='year-input']").style.color = "hsl(0, 1%, 44%)";
  }

  if (Number(yearInputElem.value) > new Date().getFullYear()) {
    document.querySelector(".error-yyyy").textContent = "Date must be in the past";
    document.querySelector(".error-yyyy").style.color = "red";
    document.querySelector("label[for='year-input']").style.color = "hsl(0, 100%, 67%)";
  }
});
