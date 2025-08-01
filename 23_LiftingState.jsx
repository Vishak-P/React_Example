// Moves state up the component tree to share between children.
function Parent() {
  const [value, setValue] = useState("");
  return (
    <>
      <InputBox value={value} setValue={setValue} />
      <DisplayBox value={value} />
    </>
  );
}
