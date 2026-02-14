import { demoApps } from "@poc/shared-ui";

type Props = {
  onOpenPost: (id: string) => void;
};

export function Feed({ onOpenPost }: Props) {
  return (
    <>
      <h1>홈 피드</h1>
      {demoApps.map((item) => (
        <article key={item.id} className="card">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <button onClick={() => onOpenPost(item.id)}>상세 열기</button>
        </article>
      ))}
      <p className="stack-note">뒤로 가기 시 피드 스크롤 상태가 유지되는지 체크하세요.</p>
    </>
  );
}
