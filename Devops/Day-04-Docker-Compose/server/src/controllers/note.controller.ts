import type { Request, Response } from "express";
import mongoose from "mongoose";
import sendResponse from "../utils/response.utils.js";
import noteDAO from "../dao/note.dao.js";

function noteIdFromRequest(req: Request): string {
  return String(req.params.id);
}

export async function createNote(req: Request, res: Response) {
  try {
    const { title, content } = req.body as { title?: unknown; content?: unknown };

    if (typeof title !== "string" || !title.trim() || typeof content !== "string" || !content.trim()) {
      return sendResponse(res, 400, "Title and content are required");
    }

    const note = await noteDAO.create({ title: title.trim(), content: content.trim() });
    return sendResponse(res, 201, "Note created successfully", note);
  } catch (error) {
    return sendResponse(res, 500, "Unable to create note", error);
  }
}

export async function getNotes(_req: Request, res: Response) {
  try {
    const notes = await noteDAO.findAll();
    return sendResponse(res, 200, "Notes fetched successfully", notes);
  } catch (error) {
    return sendResponse(res, 500, "Unable to fetch notes", error);
  }
}

export async function getNote(req: Request, res: Response) {
  try {
    const id = noteIdFromRequest(req);
    if (!mongoose.isValidObjectId(id)) return sendResponse(res, 400, "Invalid note id");

    const note = await noteDAO.findById(id);
    if (!note) return sendResponse(res, 404, "Note not found");
    return sendResponse(res, 200, "Note fetched successfully", note);
  } catch (error) {
    return sendResponse(res, 500, "Unable to fetch note", error);
  }
}

export async function updateNote(req: Request, res: Response) {
  try {
    const id = noteIdFromRequest(req);
    if (!mongoose.isValidObjectId(id)) return sendResponse(res, 400, "Invalid note id");

    const { title, content } = req.body as { title?: unknown; content?: unknown };
    if (title === undefined && content === undefined) {
      return sendResponse(res, 400, "Provide title or content to update");
    }
    if ((title !== undefined && (typeof title !== "string" || !title.trim())) ||
        (content !== undefined && (typeof content !== "string" || !content.trim()))) {
      return sendResponse(res, 400, "Title and content must be non-empty strings");
    }

    const note = await noteDAO.updateById(id, {
      ...(title === undefined ? {} : { title: title.trim() }),
      ...(content === undefined ? {} : { content: content.trim() }),
    });
    if (!note) return sendResponse(res, 404, "Note not found");
    return sendResponse(res, 200, "Note updated successfully", note);
  } catch (error) {
    return sendResponse(res, 500, "Unable to update note", error);
  }
}

export async function deleteNote(req: Request, res: Response) {
  try {
    const id = noteIdFromRequest(req);
    if (!mongoose.isValidObjectId(id)) return sendResponse(res, 400, "Invalid note id");

    const note = await noteDAO.deleteById(id);
    if (!note) return sendResponse(res, 404, "Note not found");
    return sendResponse(res, 200, "Note deleted successfully", note);
  } catch (error) {
    return sendResponse(res, 500, "Unable to delete note", error);
  }
}
