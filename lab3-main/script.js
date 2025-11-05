// ========================================================
// JavaScript DOM Manipulation Lab - 40 Mini Exercises
// ========================================================

// 🟩 PART 1: Selecting and Styling Elements (1–10)

// 1️⃣ Change text color of heading with id="title" to red.
    document.getElementById("title").style.color="red";


// 2️⃣ Change background color of all <p> elements to lightgray.

let paragraphs= document.querySelectorAll("p")
    paragraphs.forEach(function(p){
      p.style.backgroundColor="lightgray";
    });
// 3️⃣ Change heading text (#title) to "Welcome to the DOM Lab!".
 document.getElementById("title").textContent="Wellcome to the DOM Lab ! "

// 4️⃣ Add a solid black border to all <div> elements.
let div = document.querySelectorAll("div")
    div .forEach(function(div) {
  div.style.border = "1px solid ";
});

// 5️⃣ Increase font size of the first <h1> to 36px.
document.querySelector("h1").style.fontSize="36px";


// 6️⃣ Change text color of elements with class="highlight" to blue.
let highlighte = document.querySelectorAll(".highlight");

highlighte.forEach(function(element) {
  element.style.color = "blue";
});

// 7️⃣ Add CSS class "active" to the first <div>.
document.querySelector("div").classList.add("active");

// 8️⃣ Change the <body> background color to lightblue.
document.body.style.backgroundColor = "lightblue";

// 9️⃣ Set the font family of all <p> elements to Arial.
document.querySelectorAll("p").forEach(p => p.style.fontFamily = "Arial");

// 🔟 Change the image source of #sampleImage.

document.getElementById("sampleImage").src = "240_F_316188456_HgZ6ianMAXWy31T0rYMasCGKph7oEkVL.jpg";

// 🟦 PART 2: Creating and Appending Elements (11–20)

// 1️⃣1️⃣ Create a new <p> and append it to the <body>.
const newP = document.createElement("p");
newP.textContent = "This is a new paragraph added by JS.";
document.body.appendChild(newP);


// 1️⃣2️⃣ Create a new <li> and add it to the existing <ul>.
const newLi = document.createElement("li");
newLi.textContent = "New List Item";
document.getElementById("list").appendChild(newLi);

// 1️⃣3️⃣ Create a <button> labeled "Click Me!" and append it to a <div>.
const newBtn = document.createElement("button");
newBtn.textContent = "Click Me!";
document.querySelector("div").appendChild(newBtn);

// 1️⃣4️⃣ Create <h2> dynamically and insert it before the first <p>.
const newH2 = document.createElement("h2");
newH2.textContent = "Inserted H2 before first paragraph";
const firstP = document.querySelector("p");
document.body.insertBefore(newH2, firstP);

// 1️⃣5️⃣ Create an image and set width and height.
const img2 = document.createElement("sampleImage");
img2.src = "240_F_316188456_HgZ6ianMAXWy31T0rYMasCGKph7oEkVL.jpg";
img2.width = 120;
img2.height = 80;
document.body.appendChild(img2);

// 1️⃣6️⃣ Add 3 new <li> items using a loop.
const ul = document.getElementById("list");
for (let i = 1; i <= 3; i++) {
  const li = document.createElement("li");
  li.textContent = `Extra Item ${i}`;
  ul.appendChild(li);}

// 1️⃣7️⃣ Create a <div> with class "card" and text inside.
const card = document.createElement("div");
card.className = "card";
card.textContent = "This is a new card created dynamically.";
document.body.appendChild(card);

// 1️⃣8️⃣ Append a paragraph containing your name.
const nameP = document.createElement("p");
nameP.textContent = "Created by: Yusuf ";
document.body.appendChild(nameP);

// 1️⃣9️⃣ Add a <span>[Edited]</span> inside every <p>.
document.querySelectorAll("p").forEach(p => {
  const span = document.createElement("span");
  span.textContent = " [Edited]";
  p.appendChild(span);
});

// 2️⃣0️⃣ Remove the last child of <ul>.
ul.lastElementChild.remove();

// 🟨 PART 3: Event Handling (21–30)

// 2️⃣1️⃣ Add click event that shows an alert.
document.getElementById("mainButton").addEventListener("click", () => {
  alert("Main button clicked!");
});

// 2️⃣2️⃣ Change background color of a <div> when clicked.
const divEl = document.getElementById("container");
divEl.addEventListener("click", () => {
  divEl.style.backgroundColor = "lightgreen";
});

// 2️⃣3️⃣ When hovering over <p>, make it bold.
document.querySelectorAll("p").forEach(p => {
  p.addEventListener("mouseover", () => p.style.fontWeight = "bold");
});

// 2️⃣4️⃣ When mouse leaves paragraph, remove bold style.
document.querySelectorAll("p").forEach(p => {
  p.addEventListener("mouseout", () => p.style.fontWeight = "normal");
});

// 2️⃣5️⃣ Add button to hide the image.
document.getElementById("hideImageBtn").addEventListener("click", () => {
  document.getElementById("sampleImage").style.display = "none";
});

// 2️⃣6️⃣ Add button to show the image again.
document.getElementById("showImageBtn").addEventListener("click", () => {
  document.getElementById("sampleImage").style.display = "block";
});

// 2️⃣7️⃣ Create a counter button that increases with each click.
let count = 0;
const counterBtn = document.createElement("button");
counterBtn.textContent = "Count: 0";
document.body.appendChild(counterBtn);
counterBtn.addEventListener("click", () => {
  count++;
  counterBtn.textContent = `Count: ${count}`;
});

// 2️⃣8️⃣ Display entered text from an input when button clicked.
document.getElementById("displayButton").addEventListener("click", () => {
  const text = document.getElementById("userInput").value;
  document.getElementById("output").textContent = text;
});

// 2️⃣9️⃣ Change background color randomly when a button is clicked.
document.getElementById("randomBgBtn").addEventListener("click", () => {
  const randomColor = `hsl(${Math.random() * 360}, 70%, 80%)`;
  document.body.style.backgroundColor = randomColor;
});

// 3️⃣0️⃣ Display which key is pressed.
document.addEventListener("keydown", e => {
  document.getElementById("output").textContent = `Key pressed: ${e.key}`;
});

// 🟧 PART 4: Modifying and Traversing DOM (31–40)

// 3️⃣1️⃣ Change text of the first <li>.
document.querySelector("#list li").textContent = "Updated First Item";

// 3️⃣2️⃣ Get input value when button clicked.
document.getElementById("displayButton").addEventListener("click", () => {
  alert("You entered: " + document.getElementById("userInput").value);
});

// 3️⃣3️⃣ Count number of <p> and alert the count.
const pCount = document.querySelectorAll("p").length;
alert(`There are ${pCount} paragraphs.`);

// 3️⃣4️⃣ Remove all <p> elements.
document.querySelectorAll("p").forEach(p => p.remove());


// 3️⃣5️⃣ Replace existing <h2> with new one.
const oldH2 = document.querySelector("h2");
const newH2_2 = document.createElement("h2");
newH2_2.textContent = "This is the NEW H2!";
oldH2.replaceWith(newH2_2);

// 3️⃣6️⃣ Add CSS class 'highlighted' to all <li>.
document.querySelectorAll("li").forEach(li => li.classList.add("highlight"));


// 3️⃣7️⃣ Toggle a CSS class on <div> when clicked.
divEl.addEventListener("click", () => {
  divEl.classList.toggle("active");
});

// 3️⃣8️⃣ Clone an existing element and append copy.
const clone = document.getElementById("Image").cloneNode(true);
document.body.appendChild(clone);

// 3️⃣9️⃣ Scroll smoothly to bottom when button clicked.
const scrollBtn = document.createElement("button");
scrollBtn.textContent = "Scroll to Bottom";
document.body.appendChild(scrollBtn);
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

// 4️⃣0️⃣ Build list dynamically using innerHTML from an array.
const arr = ["Apple", "Banana", "Cherry", "Date"];
const dynamicList = document.createElement("ul");
dynamicList.innerHTML = arr.map(item => `<li>${item}</li>`).join("");
document.body.appendChild(dynamicList);