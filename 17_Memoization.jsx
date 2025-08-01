// Uses React.memo to avoid unnecessary re-renders.
import React from "react";

const ExpensiveComponent = React.memo(function ({ value }) {
  return <p>{value}</p>;
});
