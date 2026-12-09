// third argument is for bubbling or capturing
// true = capturing (upward direction)
// false = bubbling (downward direction)

// defination of capturing: Event capturing means when an event occurs on a child element, the event travels from the outermost parent towards the target child.
//Direction: Grandparent → Parent → Child

// defination of bubbling: Event bubbling means when an event occurs on a child element, it first executes on the child and then propagates upward to its parent elements.
// Direction: Child → Parent → Grandparent

const grandparent = document.querySelector("#grandparent");
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

grandparent.addEventListener(
  "click",
  (e) => {
    console.log("grandparent clicked");
  },
  true,
);
parent.addEventListener(
  "click",
  (e) => {
    console.log("parent clicked");
  },
  true,
);
child.addEventListener(
  "click",
  (e) => {
    console.log("child clicked");
  },
  true,
);
