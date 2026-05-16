const quotes = [

  "You are doing better than you think ✨",

  "Soft heart, strong mind 🌸",

  "Rest is productive too 🌙",

  "Your energy matters 💫",

  "Small progress is still progress 🌱"

];

const btn =
document.getElementById("btn");

const quote =
document.getElementById("quote");

btn.addEventListener("click", () => {

  const random =
  Math.floor(Math.random() * quotes.length);

  quote.textContent =
  quotes[random];

});