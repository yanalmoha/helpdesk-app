export function isUsersList(data) {
  return (
    Array.isArray(data) &&
    data.every(
      (user) =>
        user !== null &&
        Number.isInteger(user.id) &&
        typeof user.name === "string" &&
        typeof user.email === "string",
    ) &&
    new Set(data.map((user) => user.id)).size === data.length
  );
}
export function isPostsList(data, userId) {
  return (
    Array.isArray(data) &&
    data.every(
      (post) =>
        post !== null &&
        Number.isInteger(post.id) &&
        post.userId === userId &&
        typeof post.title === "string" &&
        typeof post.body === "string",
    ) &&
    new Set(data.map((post) => post.id)).size === data.length
  );
}
export function getErrorMessage(error) {
  if (error.message === "INVALID_RESPONSE") {
    return "وصلت بيانات غير متوقعة. حاول مرة أخرى.";
  }
  if (error.response?.status === 404) {
    return "المورد غير موجود. تحقق من الرابط أو المعرّف.";
  }
  if (error.response) return "تعذّر جلب البيانات من الخادم. أعد المحاولة.";
  if (["ECONNABORTED", "ETIMEDOUT"].includes(error.code)) {
    return "تأخّر الطلب أو انقطع. حاول مرة أخرى.";
  }
  if (error.request) return "لم يصل رد متاح. تحقق من الاتصال ثم أعد المحاولة.";
  return "تعذّر إكمال الطلب. حاول مرة أخرى.";
}
