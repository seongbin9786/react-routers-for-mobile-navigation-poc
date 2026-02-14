export const demoApps = [
  {
    id: "instagram",
    title: "Instagram Clone",
    description: "피드 -> 포스트 상세 -> 작성자 프로필 흐름"
  },
  {
    id: "airbnb",
    title: "Airbnb Clone",
    description: "숙소 목록 -> 숙소 상세 -> 예약 폼 흐름"
  },
  {
    id: "chat",
    title: "Messenger Clone",
    description: "대화방 목록 -> 대화방 -> 이미지 뷰어 흐름"
  }
] as const;

export type DemoAppId = (typeof demoApps)[number]["id"];
