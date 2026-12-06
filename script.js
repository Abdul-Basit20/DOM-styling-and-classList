// DOM Styling

// style property: "It allows JavaScript to access and modify an element's inline CSS styles"
const profile = document.getElementById("profile");
profile.style.color = "darkblue";
profile.style.backgroundColor = "lightblue";
profile.style.width = "400px";
profile.style.padding = "20px";
profile.style.borderRadius = "12px";
profile.style.border = "2px solid black";
profile.style.textAlign = "center";
console.log(profile.style.color);

// getComputedStyle(): "returns an object containing the computed CSS properties of an element"
const objectContaining = document.getElementById("objectContaining");
const styles = window.getComputedStyle(objectContaining);
console.log(styles.color);
console.log(styles.fontSize);
console.log(styles.backgroundColor);

// className property: "allows JavaScript to get or replace the complete class attribute of an HTML element"
// Getting a class
const paragraph = document.getElementById("description");
console.log(paragraph.className);
// Setting a class
const anotherDescription = document.getElementById("anotherDescription");
anotherDescription.className = "success";
console.log(anotherDescription.className);

// classList property:
// "It allows JavaScript to add, remove, toggle, and check individual CSS classes without replacing all existing classes"
const box = document.getElementById("box");
console.log(box.classList);

// classList.add(): "Adds a new class without removing existing classes"
box.classList.add("card");

// classList.remove(): "It can remove a class"
box.classList.remove("container");
