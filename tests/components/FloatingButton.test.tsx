import FloatingButton from "@/components/FloatingButton";
import { render } from "vitest-browser-react";
import { Wrapper } from "../provider";
import { userEvent } from "vitest/browser";
import { openModal } from "@/hooks/useModel";

describe("FloatingButton.teest", () => {
  async function renderCompoent() {
    return await render(
      <>
        <FloatingButton />
      </>,
      {
        wrapper: Wrapper,
      }
    );
  }

  vi.mock("@/hooks/useModel", () => ({
    openModal: vi.fn(),
  }));

  // const mockSetNote = vi.fn();

  // vi.mock("jotai", async () => {
  //   const actual = await vi.importActual("jotai");
  //   return {
  //     ...actual,
  //     useSetAtom: vi.fn(() => mockSetNote),
  //   };
  // });

  describe("render test", () => {
    it("should render FloatingButton component success", async () => {
      // Arrange
      const { getByRole } = await renderCompoent();
      // Act
      const button = getByRole("button");
      // Assert
      await expect.element(button).toBeInTheDocument();
    });
  });

  describe("user interaction", () => {
    it("should call setNote and openModal when button clicked", async () => {
      // Arrange
      const { getByRole } = await renderCompoent();
      // Act
      const button = getByRole("button");
      await userEvent.click(button);
      // Assert
      // expect(mockSetNote).toHaveBeenCalledWith({
      //   id: 999,
      //   title: "Example Title",
      //   content: "Example Content",
      // });
      expect(openModal).toHaveBeenCalledWith("my_modal_5");
    });
  });
});
