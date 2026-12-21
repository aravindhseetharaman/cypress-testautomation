import { User } from "../types/user";

// Test users for the practice site. These are public demo credentials.
export const VALID_USER: User = {
  username: "tomsmith",
  password: "SuperSecretPassword!",
};

export const WRONG_PASSWORD_USER: User = {
  username: "tomsmith",
  password: "not-the-password",
};
