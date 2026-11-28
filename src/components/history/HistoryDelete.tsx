interface HistoryDeleteProps {
  historyId: number;
  onDelete: (id: number) => Promise<void>;
}

export default function HistoryDelete({
  historyId,
  onDelete,
}: HistoryDeleteProps) {
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este historial?",
    );

    if (confirmed) {
      await onDelete(historyId);
    }
  };

  return (
    <button type="button" onClick={handleDelete} className="text-red-600">
      Eliminar
    </button>
  );
}
