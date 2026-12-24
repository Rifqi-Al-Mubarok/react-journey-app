function VoteSummary({ total, leaders, onReset }) {
  let status;

  if (total === 0) {
    status = "Belum ada vote";
  } else if (leaders.length > 1) {
    status = "Seri!";
  } else {
    status = `Tertinggi: ${leaders[0].name ?? leaders[0].nama}`;
  }

  return (
    <div className="vote-summary">
      <p>Total vote: {total}</p>
      <p aria-live="polite">
        <strong>{status}</strong>
      </p>
      <button type="button" onClick={onReset} disabled={total === 0}>
        Reset
      </button>
    </div>
  );
}

export default VoteSummary;
