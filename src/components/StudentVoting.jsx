import { useState } from "react";
import { students } from "../data/studentData";
import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";

// Di luar component karena nilainya tidak berubah
const candidates = students.slice(0, 2);
const initialVotes = Object.fromEntries(candidates.map((s) => [s.id, 0]));

function StudentVoting() {
  const [votes, setVotes] = useState(initialVotes);

  const handleVote = (id) => {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const handleUnvote = (id) => {
    setVotes((prev) => ({ ...prev, [id]: Math.max(0, prev[id] - 1) }));
  };

  const handleReset = () => setVotes(initialVotes);

  // Derived state: dihitung ulang setiap render
  const [first, second] = candidates;
  const total = votes[first.id] + votes[second.id];
  const topScore = Math.max(votes[first.id], votes[second.id]);
  const leaders = candidates.filter((s) => votes[s.id] === topScore);

  return (
    <section className="voting">
      <h2>Student Voting</h2>
      <div className="candidates">
        {candidates.map((student) => (
          <CandidateCard
            key={student.id}
            student={student}
            votes={votes[student.id]}
            isLeading={total > 0 && leaders.length === 1 && leaders[0].id === student.id}
            onVote={handleVote}
            onUnvote={handleUnvote}
          />
        ))}
      </div>
      <VoteBar votesA={votes[first.id]} votesB={votes[second.id]} />
      <VoteSummary total={total} leaders={leaders} onReset={handleReset} />
    </section>
  );
}

export default StudentVoting;
