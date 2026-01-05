import NoteList from "@/components/NoteList";
import { render } from "vitest-browser-react";

import { Wrapper } from "../provider";
import { worker } from "../mocks/server";
import { delay, http, HttpResponse } from "msw";

const API_URL = import.meta.env.VITE_API_URL;

describe("NoteList", () => {
  async function renderComponent() {
    return await render(
      <>
        <NoteList />
      </>,
      {
        wrapper: Wrapper,
      }
    );
  }

  describe("render test", () => {
    it("should render NoteList component success", async () => {
      // Arrange
      const { getByRole } = await renderComponent();
      await vi.waitFor(() => {
        const main = getByRole("main");

        expect(main).toBeInTheDocument();
      });
      // Act

      const noteItems = getByRole("listitem").elements();
      // Assert
      //   expect(noteItems.length).toBe(0);
      expect(noteItems.length).toBeGreaterThan(0);
    });

    it("should render NoteList component loading", async () => {
      // Arrange
      worker.use(
        http.get(API_URL, async () => {
          delay();

          return HttpResponse.json([]);
        })
      );
      const { getByRole } = await renderComponent();

      // Act
      const loading = getByRole("progressbar");

      // Assert
      await expect.element(loading).toBeInTheDocument();
    });

    it("should render NoteList component fail", async () => {
      // Arrange
      worker.use(
        http.get(API_URL, () => {
          return HttpResponse.error();
        })
      );
      const { getByRole, getByText } = await renderComponent();

      // Act
      const alertError = getByRole("alert");
      const errorText = getByText(/Error/i);

      // Assert
      await expect.element(alertError).toBeInTheDocument();
      await expect.element(errorText).toBeInTheDocument();
    });
  });
});
