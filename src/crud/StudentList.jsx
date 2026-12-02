export default function StudentList({ students, total, editingId, onEdit, onRemove }) {
  if (total === 0)
    return <p className="empty">ما في طلاب بعد. أضف أول طالب.</p>;
  if (students.length === 0)
    return <p className="empty">ما في نتائج مطابقة. غيّر البحث أو الفلتر.</p>;
  return (
    <ul className="students">
      {students.map((student) => (
        <li key={student.id} data-student-id={student.id}>
          <div>
            <strong>
              <bdi>{student.name}</bdi>
            </strong>
            <p style={{ color: student.age > 30 ? "#ff9ba9" : "inherit" }}>
              {student.age} سنة
            </p>
            <small>
              المعرّف: <bdi dir="ltr">{student.id}</bdi>
            </small>
            {editingId === student.id && <small>هذا الطالب قيد التعديل.</small>}
          </div>
          <div className="actions">
            <button type="button" onClick={() => onEdit(student)}>
              تعديل
            </button>
            <button
              type="button"
              className="danger"
              onClick={() => onRemove(student.id)}
            >
              حذف
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}