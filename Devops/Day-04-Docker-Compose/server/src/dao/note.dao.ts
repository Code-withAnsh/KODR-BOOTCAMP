import type { Model } from "mongoose";
import Note, { type NoteDocument } from "../models/note.model.js";

export type CreateNoteInput = Pick<NoteDocument, "title" | "content">;
export type UpdateNoteInput = Partial<CreateNoteInput>;

export class NoteDAO {
  private readonly noteModel: Model<NoteDocument>;

  constructor(noteModel: Model<NoteDocument> = Note) {
    this.noteModel = noteModel;
  }

  create(data: CreateNoteInput) {
    return this.noteModel.create(data);
  }

  findAll() {
    return this.noteModel.find().sort({ createdAt: -1 }).exec();
  }

  findById(id: string) {
    return this.noteModel.findById(id).exec();
  }

  updateById(id: string, data: UpdateNoteInput) {
    return this.noteModel
      .findByIdAndUpdate(id, data, { new: true, runValidators: true })
      .exec();
  }

  deleteById(id: string) {
    return this.noteModel.findByIdAndDelete(id).exec();
  }
}

export default new NoteDAO();
