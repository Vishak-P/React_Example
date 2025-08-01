test('renders welcome message', () => {
  render(<Welcome name="Vishak" />);
  expect(screen.getByText(/Hello, Vishak/i)).toBeInTheDocument();
});
