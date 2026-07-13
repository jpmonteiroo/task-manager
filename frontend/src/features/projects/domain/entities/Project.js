export class Project {
  constructor({ id, name, description, tasksCount }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.tasksCount = tasksCount;
  }

  hasTasks() {
    return this.tasksCount > 0;
  }
}
