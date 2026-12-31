let dayResultElem = document.querySelector(".result-number-dd");
let monthResultElem = document.querySelector(".result-number-mm");
let yearResultElem = document.querySelector(".result-number-yyyy");

let dayInputElem = document.querySelector(".day-input");
let monthInputElem = document.querySelector(".month-input");
let yearInputElem = document.querySelector(".year-input");

let formElem = document.querySelector("form")

let dayValue = 1;
let monthValue = 1;
let yearValue = 2000;

function validDate(date) {
  return date instanceof Date && !isNaN(date.getTime());
}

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

formElem.addEventListener("submit", (event) => {
  event.preventDefault();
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
    document.querySelector(".error-yyyy").textContent = "Year must be in the past";
    document.querySelector(".error-yyyy").style.color = "red";
    document.querySelector("label[for='year-input']").style.color = "hsl(0, 100%, 67%)";
  }
});
