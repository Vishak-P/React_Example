//  Demonstrates Higher-Order Components for component reusability.


function withGreeting(Component) {
  return function EnhancedComponent() {
    return (
      <>
        <p>Hello User</p>
        <Component />
      </>
    );
  };
}

const GreetedProfile = withGreeting(Profile);
