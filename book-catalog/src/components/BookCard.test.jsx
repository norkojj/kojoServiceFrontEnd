import { render, screen } from "@testing-library/react";
import BookCard from "./BookCard";
import {describe, test, expect} from "vitest";

describe("BookCard", () => {
test("displays book information", () => {
const book = {
id: 1,
title: "The Test Book",
author: "Test Author",
price: 19.99,
};
render(<BookCard book={book} />);

expect(screen.getByText("The Test Book", {
    selector: ".book-title"
})).toBeInTheDocument();
expect(screen.getByText("Test Author")).toBeInTheDocument();
expect(screen.getAllByText(/19\.99/).length).toBeGreaterThan(0);
});
});