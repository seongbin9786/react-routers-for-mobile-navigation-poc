type Props = {
  id: string;
  onOpenProfile: () => void;
};

export function PostDetail({ id, onOpenProfile }: Props) {
  return (
    <>
      <h1>포스트 상세: {id}</h1>
      <p>API 없이 라우터 스택 동작만 비교하기 위한 더미 컨텐츠입니다.</p>
      <button onClick={onOpenProfile}>작성자 프로필</button>
    </>
  );
}
