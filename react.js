const element1 = React.createElement(
  "h1",
  {
    id: "first",
    className: "head",
    style: { color: "pink", backgroundcolor: "black" },
  },
  "hello world from react cdn"
);
const element2 = React.createElement(
  "h1",
  {
    id: "first",
    className: "head",
    style: { color: "pink", backgroundcolor: "black" },
  },
  "hello world from second code snippet"
);
const root = ReactDOM.createRoot(document.getElementById("Root"));

root.render(element1);
root.render(element2);
// though there was a prewritten code in index.html-->root but that got replaced by react code and now if a diiferent element is rendered
// it will replace the previous one as react only allows one root element to be rendered at a time
// hence only the second element will be visible on the screen
