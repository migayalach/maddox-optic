
interface PatientDeleteProps {
  patientId: number;
  onDelete: (id: number) => Promise<void>;
}

export default function PatientDelete({
  patientId,
  onDelete,
}: PatientDeleteProps) {
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este paciente?"
    );

    if (confirmed) {
      await onDelete(patientId);
    }
  };

  return (
    <button onClick={handleDelete}>
      Eliminar
    </button>
  );
}
