import NoteItem from "@/components/NoteItem";
import type { Note } from "@/types/Note";
import { Wrapper } from "../provider";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";
import { Toaster } from "sonner";
import { openModal } from "@/hooks/useModel";

describe("NoteItem", () => {
  const mockNote: Note = {
    id: 1,
    title: "Test Note",
    content: "This is a test note",
  };

  async function renderCompoent() {
    return await render(
      <>
        <NoteItem note={mockNote} />
        <Toaster />
      </>,
      {
        wrapper: Wrapper,
      }
    );
  }

  vi.mock("@/hooks/useModel", () => ({
    openModal: vi.fn(),
  }));

  describe("render test", () => {
    it("should render NoteItem component success with edit button and delete button", async () => {
      // Arrange
      const { getByRole } = await renderCompoent();
      // Act
      const deleteButton = getByRole("button", { name: "delete-button" });
      const editButton = getByRole("button", { name: "edit-button" });
      // Assert
      await expect.element(deleteButton).toBeInTheDocument();
      await expect.element(editButton).toBeInTheDocument();
    });
  });
  describe("user interaction", () => {
    it("should open delete button with toast", async () => {
      // Arrange
      const { getByRole, getByText } = await renderCompoent();
      // Act
      const deleteButton = getByRole("button", { name: "delete-button" });
      await userEvent.click(deleteButton);
      const toast = getByText(/Note deleted successfully/i);

      // Assert
      await expect.element(toast).toBeInTheDocument();
    });

    it("should open edit button", async () => {
      // Arrange

      const { getByRole } = await renderCompoent();
      // Act
      const editButton = getByRole("button", { name: "edit-button" });
      await userEvent.click(editButton);

      // Assert
      await expect.element(editButton).toBeInTheDocument();
      expect(openModal).toHaveBeenCalledWith("my_modal_5");
    });
  });
});
