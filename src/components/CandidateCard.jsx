import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <article className={isLeading ? "candidate candidate-leading" : "candidate"}>
      <StudentProfile {...student} student={student} />
      <p className="vote-count">{votes} vote</p>
      <div className="vote-actions">
        <button type="button" onClick={() => onVote(student.id)}>
          Vote
        </button>
        <button type="button" onClick={() => onUnvote(student.id)} disabled={votes === 0}>
          Undo
        </button>
      </div>
    </article>
  );
}

export default CandidateCard;
