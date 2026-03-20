import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("button disabled initially", () => {
  render(<BookingForm availableTimes={["17:00"]} dispatch={()=>{}} />);
  expect(screen.getByRole("button")).toBeDisabled();
});