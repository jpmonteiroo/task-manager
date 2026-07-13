export function availableTaskActions(task) {
  return task.canComplete() ? ["complete", "delete"] : ["delete"];
}
