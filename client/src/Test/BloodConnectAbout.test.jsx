import { describe, it, expect } from "vitest";
import { render,screen } from "@testing-library/react";
import BloodConnectAbout from "../Components/BloodConnectAbout";


describe("About copmponent testing", () => {

it("should render the About component", () => {
render(<BloodConnectAbout/>);
const aboutElement = screen.getByRole('heading', {level: 1})
expect(aboutElement).toBeDefined();
});

it("should have the text about", () => {
render(<BloodConnectAbout/>);
const text = screen.queryByText(/about/i);
expect(text).toBeDefined();
});

it("should have the image", () => {
render(<BloodConnectAbout/>);
const image = screen.getByRole("img")
expect(image).toBeDefined();
});

it("should have the coorect alt attribute ", () => {
render(<BloodConnectAbout/>);
const image = screen.getByRole("img")
expect(image.getAttribute("alt")).toBe("devimage")
});

it("should display the correct button text ", () => {
render(<BloodConnectAbout/>);
const button = screen.getByRole("button")
expect(button.textContent).toBe("Contact developer")
});

it("should have the coorect CSS class ", () => {
render(<BloodConnectAbout/>);
const image = screen.getByRole("img")
expect(image.classList.contains("userImage")).toBe(true)
});

it("should rander the about heading attribute", () => {
render(<BloodConnectAbout/>);
const head = screen.getByRole("heading",{level:1})
expect(head.getAttribute("align")).toBe("center")
});

});


