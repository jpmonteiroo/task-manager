import { Comment } from "../entities/Comment";

export function createComment(attributes) {
  const body = attributes.body?.trim();

  if (!body) {
    throw new Error("Comment body is required");
  }

  return new Comment({
    id: attributes.id,
    body,
    author: attributes.author ?? null,
    createdAt: attributes.createdAt ?? null,
  });
}
