export function LoadingSpinner() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <div className="spinner-border" aria-hidden="true" />
      <span>Carregando</span>
    </div>
  )
}
