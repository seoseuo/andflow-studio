import pricing from "../pricing.json";
import { formatWon, optionDescriptions } from "../data";
import ChoiceCard from "./ChoiceCard";
import QuantityOption from "./QuantityOption";
const plans = {
  none: ["선택 안 함", "필요 시 건별 견적"],
  basic: ["Basic", "점검·단순 수정 월 2회"],
  standard: ["Standard", "점검·단순 수정 월 4회"],
  pro: ["Pro", "점검·단순 수정 월 8회·경미한 UI 개선"],
};
export default function QuoteOptions({ selection, update, changePackage }) {
  const business = selection.package === "business";
  return (
    <>
      <fieldset className="estimate-options">
        <legend>01. 패키지 선택</legend>
        <div className="option-stack">
          {Object.entries(pricing.packages).map(([key, pkg]) => (
            <ChoiceCard
              key={key}
              name="package"
              value={key}
              checked={selection.package === key}
              onChange={() => changePackage(key)}
              title={pkg.title}
              description={pkg.description}
              price={
                pkg.price === null
                  ? "상담 후 견적"
                  : `${formatWon(pkg.price)}부터`
              }
            />
          ))}
        </div>
        <p>모든 패키지 PC·모바일 반응형 기본 포함</p>
      </fieldset>
      {business ? (
        <fieldset className="estimate-options business-fields">
          <legend>02. 프로젝트 소개</legend>
          {[
            ["purpose", "서비스 목적"],
            ["users", "주요 사용자"],
            ["requirements", "필요 기능"],
          ].map(([key, label]) => (
            <label key={key}>
              {label} *
              <textarea
                required
                maxLength={5000}
                rows={4}
                value={selection[key]}
                onChange={(e) => update(key, e.target.value)}
              />
            </label>
          ))}
        </fieldset>
      ) : (
        <>
          <fieldset className="estimate-options">
            <legend>02. 디자인 / 화면 추가·효과</legend>
            <div className="included-screens">
              <strong>기본 포함 화면</strong>
              <p>{pricing.packages[selection.package].included}</p>
              {selection.package === "cms" && (
                <>
                  <p>
                    작업물·공지사항·자료실 등 협의한 하나의 게시 영역에서 콘텐츠
                    등록·조회·수정·삭제를 제공합니다. 콘텐츠 등록 개수마다
                    제작비를 청구하지 않습니다.
                  </p>
                  <p>
                    관리자 로그인, 이미지 입력, 페이지 나누기, 기본 검증 및
                    서버·DB 구축·배포 포함. 운영 이용료 별도. 관리자 기본 공통
                    디자인, 별도 맞춤 요청은 협의합니다.
                  </p>
                </>
              )}
            </div>
            <div className="option-stack">
              {[
                ["base", "기본 디자인 3종 중 선택", 0],
                [
                  "provided",
                  "고객 제공 디자인 적용",
                  pricing.prices.providedDesign,
                ],
                ["custom", "맞춤 디자인 제작", pricing.prices.customDesign],
              ].map(([key, title, price]) => (
                <ChoiceCard
                  key={key}
                  name="design"
                  checked={selection.design === key}
                  onChange={() => update("design", key)}
                  title={title}
                  description={optionDescriptions[key]}
                  price={price ? `+${formatWon(price)}` : "포함"}
                />
              ))}
              {["pages", "animation", "interaction"].map((key, i) => (
                <QuantityOption
                  key={key}
                  label={["일반 화면 추가", "애니메이션", "인터랙션"][i]}
                  description={optionDescriptions[key]}
                  value={selection[key]}
                  onChange={(value) => update(key, value)}
                  price={`+${formatWon(pricing.prices[key === "pages" ? "page" : key])}${key === "pages" ? " / 페이지" : "부터 / 적용 범위·기능"}`}
                />
              ))}
              <ChoiceCard
                type="checkbox"
                title="3D 효과"
                description={optionDescriptions.threeD}
                checked={selection.threeD}
                onChange={(e) => update("threeD", e.target.checked)}
                price="+100,000원부터"
              />
            </div>
            <p>
              기본 포함 화면은 중복 과금하지 않습니다. 데이터 관리 기능을 만드는
              화면은 일반 화면 추가 대신 기능 요청으로 상담합니다.
            </p>
          </fieldset>
          <fieldset className="estimate-options">
            <legend>03. 기능 추가</legend>
            <div className="option-stack">
              {Object.entries(pricing.features)
                .filter(([, feature]) =>
                  feature.packages.includes(selection.package),
                )
                .map(([key, feature]) => (
                  <ChoiceCard
                    key={key}
                    type="checkbox"
                    title={feature.title}
                    description={feature.description}
                    checked={selection.features.includes(key)}
                    onChange={(e) =>
                      update(
                        "features",
                        e.target.checked
                          ? [...selection.features, key]
                          : selection.features.filter((value) => value !== key),
                      )
                    }
                    price={`+${formatWon(feature.price)}${feature.startingAt ? "부터" : ""}`}
                  />
                ))}
            </div>
            <label className="request-field">
              추가 기능 문의 — 선택 입력
              <textarea
                maxLength={5000}
                rows={4}
                value={selection.additionalRequest}
                onChange={(e) => update("additionalRequest", e.target.value)}
                placeholder="원하는 기능이나 이용 방식을 자유롭게 적어주세요."
              />
            </label>
            <p>
              추가 요청은 자동 합산하지 않고 내용 확인 후 별도로 견적을
              안내합니다.
            </p>
          </fieldset>
          <fieldset className="estimate-options">
            <legend>04. 유지보수 플랜</legend>
            <div className="option-stack maintenance-grid">
              {Object.entries(plans).map(([key, [title, description]]) => (
                <ChoiceCard
                  key={key}
                  className={
                    key === "none"
                      ? "maintenance-none"
                      : `maintenance-plan maintenance-${key}`
                  }
                  name="maintenance"
                  title={title}
                  description={description}
                  checked={selection.maintenance === key}
                  onChange={() => update("maintenance", key)}
                  price={
                    key === "none"
                      ? "없음"
                      : `${formatWon(pricing.maintenance[key][selection.package])} / 월`
                  }
                />
              ))}
            </div>
            <p>
              단순 수정: 기존 문구·이미지 교체와 제공받은 콘텐츠 게시. 신규
              페이지·기능, DB 구조 변경, 대량 데이터 작업 별도. 수정 1회
              작업량·점검 주기·응답 기준은 계약 전 협의합니다.
            </p>
          </fieldset>
        </>
      )}
    </>
  );
}
