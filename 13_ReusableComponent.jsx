// Builds a component that can be reused with different props.
function Button({ label }) {
  return <button>{label}</button>;
}

<Button label="Save" />
<Button label="Cancel" />
