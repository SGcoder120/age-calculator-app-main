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
