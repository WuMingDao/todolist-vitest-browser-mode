import EditModal from "@/components/EditModal";
import { Wrapper } from "../provider";
import { render } from "vitest-browser-react";
import { Toaster } from "sonner";
import { useAtomValue } from "jotai";
import type { Note } from "@/types/Note";
import { openModal } from "@/hooks/useModel";
import { userEvent } from "vitest/browser";

describe("EditModal", () => {
  async function renderCompoent() {
    return await render(
      <>
        <EditModal />
        <Toaster />
      </>,
      {
        wrapper: Wrapper,
      }
    );
  }

  const mockdNoteForAdd: Note = {
    id: 999,
    title: "Test Note",
    content: "This is a test note",
  };

  const mockdNoteForUpdate: Note = {
    id: 1,
    title: "Test Note",
    content: "This is a test note",
  };

  vi.mock("jotai", async () => {
    const originalModule = await vi.importActual("jotai");

    return {
      ...originalModule,
      useAtomValue: vi.fn(),
    };
  });

  describe("render test", () => {
    it("should render EditModal component success", async () => {
      // Arrange
      vi.mocked(useAtomValue).mockReturnValue(mockdNoteForAdd);
      const { getByText } = await renderCompoent();
      openModal("my_modal_5");
      // Act
      const title = getByText(/title/i);
      const content = getByText(/content/i);

      // Assert
      await expect.element(title).toBeInTheDocument();
      await expect.element(content).toBeInTheDocument();
    });
  });

  describe("user interaction", () => {
    it("should open add buton with input", async () => {
      vi.mocked(useAtomValue).mockReturnValue(mockdNoteForAdd);
      const { getByRole, getByText } = await renderCompoent();
      openModal("my_modal_5");

      const addButton = getByRole("button", { name: /add/i });

      await userEvent.click(addButton);
      const toaster = getByText(/created/i);

      await expect.element(toaster).toBeInTheDocument();
    });

    it("should open update buton with input", async () => {
      vi.mocked(useAtomValue).mockReturnValue(mockdNoteForUpdate);
      const { getByRole, getByText } = await renderCompoent();
      openModal("my_modal_5");

      const updateButton = getByRole("button", { name: /update/i });

      await userEvent.click(updateButton);
      const toaster = getByText(/updated/i);

      await expect.element(toaster).toBeInTheDocument();
    });

    it("should display the correct context in the input after user type", async () => {
      // Arrange
      vi.mocked(useAtomValue).mockReturnValue(mockdNoteForUpdate);
      const { getByRole } = await renderCompoent();
      openModal("my_modal_5");

      // Act
      const titleInput = getByRole("textbox", { name: "title-input" });
      const contentInput = getByRole("textbox", { name: "content-input" });

      await userEvent.click(titleInput);
      await userEvent.clear(titleInput);
      await userEvent.keyboard("New Title");

      await userEvent.click(contentInput);
      await userEvent.clear(contentInput);
      await userEvent.keyboard("New New");

      // Assert
      await expect.element(titleInput).toBeInTheDocument();
      await expect.element(contentInput).toBeInTheDocument();

      await expect.element(titleInput).toHaveValue("New Title");
      await expect.element(contentInput).toHaveValue("New New");
    });
  });
});
