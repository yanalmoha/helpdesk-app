import { useState } from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
const initialStudents = [
  { id: 's1', name: 'ليان', age: 24 },
  { id: 's2', name: 'عمر', age: 35 },
  { id: 's3', name: 'نور', age: 31 }
];
const emptyDraft = { name: '', ageText: '' };
let nextId = 4;
export default function CrudApp() {
  const [students, setStudents] = useState(initialStudents);
  const [draft, setDraft] = useState(emptyDraft);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');
  const [onlyOlder, setOnlyOlder] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [pendingId, setPendingId] = useState(null);
  const visible = students.filter(student =>
    student.name.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!onlyOlder || student.age > 30)
  );
  function resetForm() {
    setDraft(emptyDraft); setEditingId(null); setError('');
  }
  function save(event) {
    event.preventDefault();
    const name = draft.name.trim();
    if (name.length < 2 || name.length > 50) {
      setError('الاسم من حرفين إلى 50 حرفًا.'); return;
    }
    if (draft.ageText.trim() === '') {
      setError('اكتب العمر أولًا.'); return;
    }
    const age = Number(draft.ageText);
    if (!Number.isInteger(age) || age < 1 || age > 120) {
      setError('العمر عدد صحيح من 1 إلى 120.'); return;
    }
    if (editingId === null) {
      const student = { id: `s${nextId++}`, name, age };
      setStudents(current => [...current, student]);
      setNotice('تمت إضافة الطالب.');
    } else {
      setStudents(current => current.map(student =>
        student.id === editingId ? { ...student, name, age } : student
      ));
      setNotice('تم حفظ التعديل مع بقاء المعرّف نفسه.');
    }
    resetForm(); setQuery(''); setOnlyOlder(false);
  }
  function edit(student) {
    setEditingId(student.id);
    setDraft({ name: student.name, ageText: String(student.age) });
    setError(''); setNotice('عدّل الحقول ثم احفظ، أو ألغِ المسودة.');
  }
  function confirmRemove() {
    setStudents(current => current.filter(student => student.id !== pendingId));
    if (editingId === pendingId) resetForm();
    setPendingId(null); setNotice('تم حذف الطالب.');
  }
  return (
    <main className="lab">
      <h1>إدارة قائمة الطلاب</h1>
      <p>
        المجموع: {students.length} · النتائج: {visible.length}
      </p>
      {notice && (
        <p role="status" className="success">
          {notice}
        </p>
      )}
      <StudentForm
        draft={draft}
        setDraft={setDraft}
        error={error}
        editing={editingId !== null}
        onSave={save}
        onCancel={() => {
          resetForm();
          setNotice("ألغيت المسودة؛ البيانات المحفوظة لم تتغير.");
        }}
      />
      <section className="filters">
        <label>
          البحث بالاسم
          <input
            dir="auto"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={onlyOlder}
            onChange={(event) => setOnlyOlder(event.target.checked)}
          />{" "}
          الأكبر من 30 فقط
        </label>
      </section>
      {pendingId !== null && (
        <aside className="confirmation" role="group" aria-label="تأكيد الحذف">
          <p>
            هل تريد حذف الطالب صاحب المعرّف <bdi dir="ltr">{pendingId}</bdi>؟
          </p>
          <button type="button" className="danger" onClick={confirmRemove}>
            تأكيد الحذف
          </button>
          <button type="button" onClick={() => setPendingId(null)}>
            تراجع عن الحذف
          </button>
        </aside>
      )}
      <StudentList
        students={visible}
        total={students.length}
        editingId={editingId}
        onEdit={edit}
        onRemove={setPendingId}
      />
      <small>
        البيانات داخل ذاكرة الصفحة. تحديث الصفحة يعيد بيانات البداية.
      </small>
    </main>
  );
}