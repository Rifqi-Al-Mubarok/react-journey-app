import { students } from "../data/studentData";

function StudentList() {
  return (
    <section className="voting">
      <h1>Daftar Siswa</h1>
      {students.map((s) => (
        <p key={s.id}>{s.name} ({s.kelas})</p>
      ))}
    </section>
  );
}

export default StudentList;
