import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders booking heading", () => {
  render(<App />);
  expect(screen.getByText(/reserve a table/i)).toBeInTheDocument();
});