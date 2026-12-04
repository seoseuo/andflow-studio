import pricing from "./pricing.json";
export const formatWon = (amount) =>
  `${new Intl.NumberFormat("ko-KR").format(amount)}원`;
export const { prices, maintenance } = pricing;

export const optionDescriptions = {
  base: "준비된 세 가지 디자인 중 하나를 선택해 제작합니다.",
  provided: "고객이 제공한 디자인을 기준으로 화면을 구현합니다.",
  custom:
    "화면 수와 무관한 고정 디자인비입니다. 추가 화면 개발비는 별도입니다.",
  pages:
    "기본 포함 화면 외에 일반 안내 화면을 추가합니다. 데이터 관리 화면은 별도 상담합니다.",
  animation:
    "등장·전환 등 화면 요소의 움직임을 추가합니다. 적용 범위별로 산정합니다.",
  interaction:
    "클릭·드래그·스크롤 등 사용자의 조작에 반응하는 동작을 추가합니다.",
  threeD:
    "입체감 있는 시각 효과를 추가합니다. 표현 방식과 적용 범위에 따라 금액이 달라집니다.",
};
