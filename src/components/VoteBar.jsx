function VoteBar({ votesA, votesB }) {
  const total = votesA + votesB;
  const percentA = total === 0 ? 50 : Math.round((votesA / total) * 100);

  return (
    <div
      className="vote-bar"
      role="progressbar"
      aria-label="Persentase vote kandidat pertama"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentA}
    >
      <div className="vote-bar-a" style={{ width: `${percentA}%` }} />
    </div>
  );
}

export default VoteBar;
