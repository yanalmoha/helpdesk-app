import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "../src/api";
import { isPostsList, getErrorMessage } from "../src/response";

export default function App() {

  const [userId, setUserId] = useState(1);
  const [retryKey, setRetryKey] = useState(0);
  const [result, setResult] = useState({
    userId: 1,
    loading: true,
    posts: [],
    error: "",
  });

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    async function loadPosts() {
      setResult({ userId, loading: true, posts: [], error: "" });
      try {
        const response = await api.get("/posts", {
          params: { userId },
          signal: controller.signal,
        });
        if (!isPostsList(response.data, userId))
          throw new Error("INVALID_RESPONSE");
        if (active) {
          setResult({
            userId,
            loading: false,
            posts: response.data,
            error: "",
          });
        }
      } catch (error) {
        if (!active || axios.isCancel(error)) return;
        setResult({
          userId,
          loading: false,
          posts: [],
          error: getErrorMessage(error),
        });
      }
    }
    loadPosts();
    return () => {
      active = false;
      controller.abort();
      console.log("cleanup: user", userId);
    };
  }, [userId, retryKey]);

  const loading = result.userId !== userId || result.loading;

  let content;
  if (loading) {
    content = <p role="status">جاري تحميل المنشورات…</p>;
  } else if (result.error) {
    content = (
      <p role="alert" className="error">
        {result.error}
      </p>
    );
  } else if (result.posts.length === 0) {
    content = <p>لا توجد منشورات لهذا المستخدم.</p>;
  } else {
    content = (
      <ul className="posts">
        {result.posts.map((post) => (
          <li key={post.id}>
            <h3>
              <bdi>{post.title}</bdi>
            </h3>
            <p>
              <bdi>{post.body}</bdi>
            </p>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="lab" dir="rtl">
      <label htmlFor="user">صاحب المنشورات</label>
      <select
        id="user"
        value={userId}
        onChange={(event) => setUserId(Number(event.target.value))}
      >
        <option value="1">المستخدم 1</option>
        <option value="2">المستخدم 2</option>
        <option value="999">المستخدم 999 — نتيجة فارغة</option>
      </select>
      <button
        disabled={loading}
        onClick={() => setRetryKey((value) => value + 1)}
      >
        إعادة المحاولة test test 
      </button>
      <div aria-busy={loading}>{content}</div>
    </main>
  );
}
