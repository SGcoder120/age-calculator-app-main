# Frontend Mentor - Age calculator app

This is a solution to the [Age calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Enter a day, month, and year in the form
- Submit the form and see the elapsed age in years, months, and days
- Receive feedback when a field is empty or outside its valid range
- Receive feedback for invalid calendar dates and future dates
- Use the interface on mobile and desktop screen sizes

### Screenshot

![Age calculator app preview](./desktop.jpg)
![Age calculator mobile preview](./mobile.png)

### Links

- Repository: [SGcoder120/age-calculator-app-main](https://github.com/SGcoder120/age-calculator-app-main)
- Live Site URL: [Live Demo](https://age-calculator-app-main-neon.vercel.app/)

## My process

### Built with

- Semantic HTML5
- CSS custom properties
- CSS Flexbox
- Responsive CSS media queries
- Vanilla JavaScript
- Browser constraint validation and custom validity
- The `Temporal` API for calendar-date validation and age calculation
- Local Poppins font files

### What I learned

This project helped practice connecting a form to JavaScript-driven results. The main pieces are:

- Reading and validating number inputs before calculating a result
- Using `Temporal.PlainDate` to reject impossible dates such as April 31
- Comparing an entered date with the current date to prevent future ages
- Updating the result elements only after the form passes validation
- Using a responsive layout and custom styles for labels, inputs, errors, and the submit button

The app uses `Temporal.Now.plainDateISO()` and `Temporal.PlainDate.from()` for date handling. A browser with `Temporal` support is required for the current implementation.

### Continued development

Possible improvements for a future revision include:

- Adding an explicit fallback if the `Temporal` API is unavailable
- Improving validation messages for each individual field
- Refining keyboard focus and hover states
- Adding number animation after a successful calculation
- Increasing layout consistency across smaller and larger screen sizes

## Running locally

The project has no build step or package dependencies. Open `index.html` directly in a browser.

## Author

- GitHub - [@SGcoder120](https://github.com/SGcoder120)
- Frontend Mentor - [@SGcoder120](https://www.frontendmentor.io/profile/SGcoder120)
