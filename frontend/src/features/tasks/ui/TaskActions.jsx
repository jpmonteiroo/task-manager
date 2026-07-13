import { useState } from "react";
import { Button } from "../../../shared/components/Button";
import { Modal } from "../../../shared/components/Modal";
import { availableTaskActions } from "../domain/policies/taskActions";

const TASK_ACTION_REGISTRY = {
  complete: {
    label: "Completar",
    execute: (task, commands) => commands.complete(task.id),
  },
  delete: {
    label: "Excluir",
    variant: "dangerSubtle",
    className: "rounded-lg px-2.5 py-1.5 text-sm",
  },
};

export function TaskActions({
  task,
  commands,
  isExecuting,
  actionNames,
  onDeleteSuccess,
  className = "",
}) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const availableActions = availableTaskActions(task);
  const actions = actionNames
    ? availableActions.filter((actionName) => actionNames.includes(actionName))
    : availableActions;

  function handleAction(actionName, action) {
    if (actionName === "delete") {
      setIsDeleteModalOpen(true);
      return;
    }

    action.execute(task, commands);
  }

  async function handleDelete() {
    try {
      await commands.delete(task.id);
      setIsDeleteModalOpen(false);
      onDeleteSuccess?.(task);
    } catch {
      // The mutation exposes its error state to the page and keeps the modal open
      // so the user can retry or cancel the operation.
    }
  }

  return (
    <>
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {actions.map((actionName) => {
          const action = TASK_ACTION_REGISTRY[actionName];

          if (!action) return null;

          return (
            <Button
              key={actionName}
              onClick={() => handleAction(actionName, action)}
              disabled={isExecuting}
              variant={action.variant}
              className={action.className}
            >
              {isExecuting ? "Processando..." : action.label}
            </Button>
          );
        })}
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Excluir tarefa"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={isExecuting}>
              {isExecuting ? "Excluindo..." : "Excluir tarefa"}
            </Button>
          </>
        }
      >
        Tem certeza de que deseja excluir a tarefa “{task.title}”? Esta ação não
        poderá ser desfeita.
      </Modal>

    </>
  );
}
