import { http, HttpResponse } from "msw";
import { notes } from "./collections/notes";
import { generateNote } from "./utils/notes";
import type { Note } from "@/types/Note";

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

  http.post(API_URL, async ({ request }) => {
    const newNote = await request.clone().json();
    const createdNote = await notes.create(newNote as Note);

    return HttpResponse.json(createdNote);
  }),

  http.patch(`${API_URL}/:id`, async ({ request, params }) => {
    const { id } = params;
    const updates = (await request.json()) as Partial<Note>;

    const updatedNote = notes.update(
      (q) => q.where({ id: Number(id) }),
      {
        data(note) {
          Object.assign(note, updates);
        },
      }
    );

    return HttpResponse.json(updatedNote);
  }),
];
