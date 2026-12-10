import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./components/bumpchart", () => () => <div>Contest rank chart</div>);
jest.mock("./components/TimeRangeChart", () => () => <div>Submission activity chart</div>);
jest.mock("./components/Funnel", () => () => <div>Contest solve funnel chart</div>);
jest.mock("./components/MyResponsiveRadialBar", () => () => <div>Language verdict chart</div>);

test("renders the CFLens insight dashboard", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /read the patterns/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /contest rank movement/i })).toBeInTheDocument();
  expect(screen.getByText("Contest rank chart")).toBeInTheDocument();
  expect(screen.getByTitle(/CFLens project demonstration/i)).toBeInTheDocument();
});
