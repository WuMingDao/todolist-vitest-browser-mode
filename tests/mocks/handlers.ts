import { http, HttpResponse } from "msw";
import { notes } from "./collections/notes";
import { generateNote } from "./utils/notes";

const API_URL = import.meta.env.VITE_API_URL;

await notes.createMany(10, (idx: number) => {
  return generateNote(idx + 1);
});

export const handlers = [
  http.get(API_URL, () => {
    return HttpResponse.json(notes.all());
  }),

  http.delete(`${API_URL}/:id`, async ({ params }) => {
    const { id } = params;

    const deleteNote = notes.delete((q) => q.where({ id: Number(id) }));
    return HttpResponse.json(deleteNote);
  }),
];
