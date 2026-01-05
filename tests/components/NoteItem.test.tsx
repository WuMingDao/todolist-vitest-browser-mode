import NoteItem from "@/components/NoteItem";
import type { Note } from "@/types/Note";
import { Wrapper } from "../provider";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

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
      </>,
      {
        wrapper: Wrapper,
      }
    );
  }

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
  });
});
