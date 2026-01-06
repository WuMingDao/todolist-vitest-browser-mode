import Navbar from "@/components/Navbar";
import { Wrapper } from "../provider";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

describe("Navbar", () => {
  async function renderCompoent() {
    return await render(
      <>
        <Navbar />
      </>,
      {
        wrapper: Wrapper,
      }
    );
  }

  describe("render test", () => {
    it("should render Navbar component success", async () => {
      // Arrange
      const { getByRole } = await renderCompoent();
      // Act
      const navbar = getByRole("navigation");
      // Assert
      await expect.element(navbar).toBeInTheDocument();
    });

    it("should render Navbar component with title and toggle theme button", async () => {
      // Arrange
      const { getByText, getByRole } = await renderCompoent();
      // Act
      const title = getByText(/Momentum/i);
      const toggleThemeButon = getByRole("checkbox");
      // Assert
      await expect.element(title).toBeInTheDocument();
      await expect.element(toggleThemeButon).toBeInTheDocument();
    });
  });
  describe("user interaction", () => {
    it("should open toggle theme button", async () => {
      // Arrange
      const { getByText } = await renderCompoent();
      // Act
      const dark = getByText("🌞");
      const light = getByText("🌚");

      expect(document.documentElement.getAttribute("data-theme")).toBeNull();
      await userEvent.click(dark);

      expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

      await userEvent.click(light);

      // // Assert
      expect(document.documentElement.getAttribute("data-theme")).toBeNull();
    });
  });
});
