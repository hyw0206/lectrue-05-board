import { useEffect, useState } from "react";
import { Link } from "react-router";
import styles from "./Home.module.css";
function Home() {
  // 초기 값이 이미 true라서 TS 엔진이 이미 타입을 boolean으로 고정시킴
  // useState<만들어지는 대상의 타입>(초기값) 으로 타입 지정
  const [loading, setLoading] = useState(true);

  // 초기값을 [] 해서 posts가 []가 되는건 알지만
  // 어느 타입의 요소가 들어갈 지 모름 => never[] 타입으로 강제
  // 배열은 배열인데 요소가 들어갈 수 없는 상태
  const [posts, setPosts] = useState<{ userId: string; id: number; title: string; body: string }[]>(
    [],
  );
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then((data: { userId: string; id: number; title: string; body: string }[]) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);
  if (loading) {
    return <div className={styles.loading}>데이터를 로드 중입니다...</div>;
  }
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>커뮤니티 게시판</h1>
      <table className={styles.boardTable}>
        <thead>
          <tr>
            <th className={styles.idCell}>번호</th>
            <th className={styles.titleCell}>제목</th>
            <th>작성자 ID</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post, idx) => (
            <tr key={idx} className={styles.tableRow}>
              <td className={styles.idCell}>{post.id}</td>
              <td>
                <Link to={`/${post.title}`} className={styles.link}>
                  {post.title}
                </Link>
              </td>
              <td style={{ textAlign: "center", color: "#666" }}>{post.userId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Home;
