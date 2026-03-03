let quotes = [
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "Don’t watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        text: "You have to believe in yourself when no one else does.",
        author: "Serena Williams"
    }
];

let btn = document.querySelector("#btn");
let quotetextContainer = document.querySelector("#quotetext");
let author=document.querySelector("#author")
let cartona = ``

btn.addEventListener("click", function () {
    let i = Math.floor(Math.random() * quotes.length);
    let cartona = `
        <p id="text"><b>"${quotes[i].text}"</b></p>
        <span id="author">~ ${quotes[i].author} ~</span>
    `;
    quotetextContainer.innerHTML = cartona;
});

