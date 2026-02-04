# Short Response Questions

Answer the following questions in 2-4 sentences each. Be specific and use vocabulary from the lessons. Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

## Question 1: Loading JavaScript

Examine the HTML code below:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button Clicker</title>
    <link rel="stylesheet" href="style.css" />
    <script src="index.js"></script>
  </head>
  <body>
    <h1>Button Clicker</h1>
    <button id="my-button">Click Me!</button>
  </body>
</html>
```

In the `index.js` file, they have the code:

```js
document.querySelector("#my-button").style.color = "red";
```

But an error is thrown.

1. What is the error (be specific)?
2. Why does this error occur?
3. What can be done to fix it?

The error in this code is TypeError. The properties cannot be read because the `<script>` tag isn't placed at the end of the body. To fix this, you simply move the `<script>` tag at the end of the body in the HTML.

## Question 2: event.target vs event.currentTarget

Consider this HTML:

```html
<div id="button-container">
  <button>Click Me</button>
</div>
```

And this JavaScript:

```js
const div = document.querySelector("#button-container");
div.addEventListener("click", (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

When a user clicks the button, both `event.target` and `event.currentTarget` are logged. Explain what each property represents in this scenario and why they might be different.

`event.target` in this context refers to the element that is clicked. `event.currentTarget` refers to the element that is listening for the event. Here, the button itself is where the click originates and so is the `event.target`, while the `div` is the `event.currentTarget` because that's the element that handles the event.

## Question 3: Creating Elements Dynamically

Look at the JavaScript code below that is attempting to create a product card dynamically and add it to the body.

```js
const product = {
  name: "iPhone 17",
  price: 1099.99,
  img: "./images/iphone17.png",
};

/* Desired structure: 
<div>
  <img src="./images/iphone17.png">
  <h3>iPhone 17</h3>
  <p>$1099.99</p>
</div>
*/

const productCard = document.createElement("div");
const productImage = document.createElement("img");
const productName = document.createElement("h3");
const productPrice = document.createElement("p");

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

document.body.append(productCard);
```

However, when the page loads and the code is executed, the user isn't able to see the image, product name or product price. What is the issue with this code?

The user isn't able to see the image, product name or product price because while these sections were created, they were never attached to the `<div>`. To fix this, you must **append** the image, produce name and product price into the div with `productCard.append(productImage, produceName, productPrice)` and then put the div back on to the page, something that `document.body.append(productCard)` does already.

## Question 4: Event Delegation and event.target.closest()

Consider this HTML:

```html
<ul id="todo-list">
  <li id="todo-1">
    <p class="description">Walk the dog</p>
    <p class="is-complete">✅</p>
  </li>
  <li id="todo-2">
    <p class="description">Take out the trash</p>
    <p class="is-complete">❌</p>
  </li>
  <li id="todo-3">
    <p class="description">Wash the dishes</p>
    <p class="is-complete">❌</p>
  </li>
</ul>
```

And this JavaScript:

```js
const todoList = document.querySelector("#todo-list");
todoList.addEventListener("click", (event) => {
  const clickedLi = event.target.closest("li");

  if (!clickedLi) return;

  clickedLi.querySelector(".is-complete").textContent = "✅";
});
```

1. What is the name for this approach to event handling? What is the alternative and why is this approach better?
2. Explain what the `event.target.closest('li')` method does and why it is essential to this approach.

This type event handling is called **event delegation**. The alternative to this is creating several individual event listeners. Event delegation allows for one single event listener, preventing the need to create a new one for every item.
`event.target.closest('li)` method allows you to find the closest ancestor, or the element itself that matches the selector. In this case, it ends up searching up the **DOM** tree, in order to find the closest ancestor that matches the selector, `<li>`.

## Question 5: NodeList

Do some independent learning and reading about the `querySelectorAll()` method. Then, answer these questions:

1. What is the difference between `querySelectorAll()` and `querySelector()`. Give an example of when you would use `querySelectorAll()`.
2. What is the difference between a `NodeList` and an array? Why is it important to know this difference?

**Your Answer:**

1. The difference between `querySelectorAll` and `querySelector()` is in its specificity. `querySelector()` returns the **first** element matching the CSS selector, whereas `querySelectorAll()` returns **all** elements that match the CSS selector, in the form of a **NodeList**. You would use `querySelectorAll()` by making a class that targets multiple tags with the same name for each.

2. A **Nodelist** is an array of all elements matching the CSS selector. It key difference against arrays is that you can't use most array methods, except for `forEach`. In order to use array methods, you could first at the **spread** the Nodelist into an array first. It's important to differentiate it from an array, because it only has array-like behavior.
