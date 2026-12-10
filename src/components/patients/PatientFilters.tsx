interface PatientFiltersProps {
  nameFilter: string;
  carnetFilter: string;
  onNameChange: (value: string) => void;
  onCarnetChange: (value: string) => void;
}

export default function PatientFilters({
  nameFilter,
  carnetFilter,
  onNameChange,
  onCarnetChange,
}: PatientFiltersProps) {
  return (
    <div className="card grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
      <div>
        <label htmlFor="filter-name" className="form-label">
          Buscar por nombre
        </label>
        <input
          id="filter-name"
          type="text"
          value={nameFilter}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Nombre o apellido..."
          className="form-input"
        />
      </div>

      <div>
        <label htmlFor="filter-carnet" className="form-label">
          Buscar por carnet
        </label>
        <input
          id="filter-carnet"
          type="text"
          value={carnetFilter}
          onChange={(event) => onCarnetChange(event.target.value)}
          placeholder="Número de carnet..."
          className="form-input"
        />
      </div>
    </div>
  );
}
