// Shows how to handle events like onClick, onChange, etc.
function ClickMe() {
  function handleClick() {
    alert("Button clicked!");
  }
  return <button onClick={handleClick}>Click</button>;
}
