interface MessageProps {
  message: string
  kind?: 'warning' | 'danger'
  onClose: () => void
}

export function Message({ message, kind = 'warning', onClose }: MessageProps) {
  const tone = kind === 'danger' ? 'alert-danger' : 'alert-warning'
  return (
    <div className={`alert alert-dismissible ${tone}`} role="alert">
      <strong>{kind === 'danger' ? 'Erro' : 'Atenção'}:</strong> {message}
      <button type="button" className="btn-close" aria-label="Fechar aviso" onClick={onClose} />
    </div>
  )
}
