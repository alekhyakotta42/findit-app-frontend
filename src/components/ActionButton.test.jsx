import { fireEvent, render, screen } from "@testing-library/react";
import ActionButton from "./ActionButton";

// Check that the reusable button can show text and respond to a click.
test("ActionButton renders text and handles a click", () => {
  const handleClick = jest.fn();

  render(
    <ActionButton className="test-class" onClick={handleClick}>
      Listings
    </ActionButton>
  );

  const button = screen.getByRole("button", { name: "Listings" });
  fireEvent.click(button);

  expect(button).toBeInTheDocument();
  expect(handleClick).toHaveBeenCalledTimes(1);
});
