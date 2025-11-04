// if we want both to be visible we will add them both in a single parent element like div and then render both of them in that div
const element1 = React.createElement(
  "h1",
  { style: { color: "pink", backgroundColor: "black" } },
  "hello this is first element"
);
const element2 = React.createElement(
  "h2",
  { style: { color: "black", backgroundColor: "pink" } },
  "hello this is second element"
);
const container = React.createElement("div", {}, [element1, element2]);
const root = ReactDOM.createRoot(document.getElementById("Root"));
root.render(container);
