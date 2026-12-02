export default function StudentForm({ draft, setDraft, error, editing, onSave, onCancel }) {
  return (
    <form className="student-form" onSubmit={onSave} noValidate>
      <h2>{editing ? "تعديل طالب" : "طالب جديد"}</h2>
      <label htmlFor="student-name">اسم الطالب</label>
      <input
        id="student-name"
        dir="auto"
        value={draft.name}
        onChange={(event) =>
          setDraft((current) => ({ ...current, name: event.target.value }))
        }
      />
      <label htmlFor="student-age">العمر</label>
      <input
        id="student-age"
        type="number"
        value={draft.ageText}
        onChange={(event) =>
          setDraft((current) => ({ ...current, ageText: event.target.value }))
        }
      />
      <small>الاسم من 2 إلى 50 حرفًا. العمر عدد صحيح من 1 إلى 120.</small>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <div className="actions">
        <button type="submit">
          {editing ? "حفظ التعديل" : "إضافة الطالب"}
        </button>
        <button type="button" onClick={onCancel}>
          إلغاء المسودة
        </button>
      </div>
    </form>
  );
}