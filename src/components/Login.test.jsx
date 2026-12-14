import { fireEvent, render, screen } from "@testing-library/react";
import Login from "./Login";

// Check that the login form rejects a value without a complete email shape.
test("Login shows an error for an invalid email", () => {
  render(<Login onLoginSuccess={jest.fn()} />);

  fireEvent.change(screen.getByLabelText("Email Address *"), {
    target: { value: "invalid-email" },
  });
  fireEvent.change(screen.getByLabelText("Password *"), {
    target: { value: "123456" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Log In" }));

  expect(
    screen.getByText("Please enter a valid email address.")
  ).toBeInTheDocument();
});

// Check that valid login details call the success callback.
test("Login calls onLoginSuccess for valid details", () => {
  const handleLoginSuccess = jest.fn();
  render(<Login onLoginSuccess={handleLoginSuccess} />);

  fireEvent.change(screen.getByLabelText("Email Address *"), {
    target: { value: "student@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password *"), {
    target: { value: "123456" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Log In" }));

  expect(handleLoginSuccess).toHaveBeenCalledWith({
    name: "student",
    email: "student@example.com",
  });
});
