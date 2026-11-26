export default function ErrorBox({ message, onRetry }) {
  return (
    <div className="alert alert-danger d-flex justify-content-between align-items-center gap-2 flex-wrap">
      <span>{message}</span>
      {onRetry && <button className="btn btn-sm btn-outline-danger" onClick={onRetry}>Try again</button>}
    </div>
  )
}
