interface OrderDeleteProps {
  orderId: number;
  onDelete: (id: number) => Promise<void>;
}

export default function OrderDelete({ orderId, onDelete }: OrderDeleteProps) {
  const handleDelete = async () => {
    const confirmed = window.confirm("¿Estás seguro de eliminar este pedido?");

    if (confirmed) {
      await onDelete(orderId);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-red-700"
    >
      Eliminar
    </button>
  );
}
