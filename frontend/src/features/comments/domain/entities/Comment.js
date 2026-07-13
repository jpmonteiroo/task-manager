export class Comment {
  constructor({ id, body, author, createdAt }) {
    this.id = id;
    this.body = body;
    this.author = author;
    this.createdAt = createdAt;
  }

  isAuthoredBy(userId) {
    return this.author?.id === userId;
  }
}
