let dayResultElem = document.querySelector(".result-number-dd");
let monthResultElem = document.querySelector(".result-number-mm");
let yearResultElem = document.querySelector(".result-number-yyyy");

let dayInputElem = document.querySelector(".day-input");
let monthInputElem = document.querySelector(".month-input");
let yearInputElem = document.querySelector(".year-input");

dayInputElem.addEventListener("input", () => {
  if (dayInputElem.value) {
    dayResultElem.textContent = dayInputElem.value;
  } else {
    dayResultElem.textContent = "--";
  }
});

monthResultElem.addEventListener("input", () => {
  if (monthInputElem.value) {
    monthResultElem.textContent = monthInputElem.value;
  } else {
    monthResultElem.textContent = "--";
  }
});

yearResultElem.addEventListener("input", () => {
  if (yearInputElem.value) {
    yearResultElem.textContent = yearInputElem.value;
  } else {
    yearResultElem.textContent = "--";
  }
});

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
  return [diff.years, diff.months, diff.days];
}

console.log(differenceFromNow("2024-01-01"));
