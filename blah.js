const anim = [
  { name: "one", type: "dog" },
  { name: "two", type: "cat" },
  { name: "three", type: "mouse" },
  { name: "four", type: "cat" },
  { name: "five", type: "dog" },
];

anim
  .filter((anim) => anim.type === "dog")
  .forEach((anim) => console.log(anim.name));
