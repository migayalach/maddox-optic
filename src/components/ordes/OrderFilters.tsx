import { useState } from "react";

interface OrderFiltersProps {
  orderNumber: string;
  carnet: string;
  dateFrom: string;
  dateTo: string;
  stateFilter: string;
  states: { id_state: number; name_state: string }[];
  onOrderNumberChange: (value: string) => void;
  onCarnetChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onStateChange: (value: string) => void;
}

export default function OrderFilters({
  orderNumber,
  carnet,
  dateFrom,
  dateTo,
  stateFilter,
  states,
  onOrderNumberChange,
  onCarnetChange,
  onDateFromChange,
  onDateToChange,
  onStateChange,
}: OrderFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const activeFilters = [
    orderNumber,
    carnet,
    dateFrom,
    dateTo,
    stateFilter,
  ].filter(Boolean).length;

  const clearFilters = () => {
    onOrderNumberChange("");
    onCarnetChange("");
    onDateFromChange("");
    onDateToChange("");
    onStateChange("");
  };

  return (
    <>
      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-slate-800 px-5 py-3 text-white shadow-lg transition hover:bg-slate-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 4h18M6 10h12m-9 6h6m-3 4v-4"
          />
        </svg>
        Filtros
        {activeFilters > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-slate-800">
            {activeFilters}
          </span>
        )}
      </button>

      {/* Panel de filtros */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/30"
            onClick={() => setIsOpen(false)}
          />

          <div className="fixed bottom-24 right-6 z-50 w-[calc(100%-3rem)] max-w-md rounded-xl border border-gray-200 bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">
                Filtrar pedidos
              </h3>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-2 py-1 text-xl text-gray-500 hover:bg-gray-100"
                aria-label="Cerrar filtros"
              >
                ×
              </button>
            </div>

            <div className="max-h-[60vh] space-y-4 overflow-y-auto">
              <div>
                <label htmlFor="filter-order-number" className="form-label">
                  N.º de pedido
                </label>
                <input
                  id="filter-order-number"
                  type="text"
                  value={orderNumber}
                  onChange={(event) => onOrderNumberChange(event.target.value)}
                  placeholder="Ej. MDO-108"
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="filter-order-carnet" className="form-label">
                  Carnet del paciente
                </label>
                <input
                  id="filter-order-carnet"
                  type="text"
                  value={carnet}
                  onChange={(event) => onCarnetChange(event.target.value)}
                  placeholder="Número de carnet..."
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="filter-order-state" className="form-label">
                  Estado
                </label>
                <select
                  id="filter-order-state"
                  value={stateFilter}
                  onChange={(event) => onStateChange(event.target.value)}
                  className="form-input"
                >
                  <option value="">Todos los estados</option>
                  {states.map((state) => (
                    <option key={state.id_state} value={String(state.id_state)}>
                      {state.name_state}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-date-from" className="form-label">
                  Fecha desde
                </label>
                <input
                  id="filter-date-from"
                  type="date"
                  value={dateFrom}
                  max={dateTo || undefined}
                  onChange={(event) => onDateFromChange(event.target.value)}
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="filter-date-to" className="form-label">
                  Fecha hasta
                </label>
                <input
                  id="filter-date-to"
                  type="date"
                  value={dateTo}
                  min={dateFrom || undefined}
                  onChange={(event) => onDateToChange(event.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={clearFilters}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="m16 16 4 4" />
                </svg>
                Limpiar filtros
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
