import type { ScoreResult } from "@/lib/score-results";

/** Danny Hong's introduction, in his own voice. Keep every claim true of the lessons and this site. */
export function DannyIntro({ results }: { results: ScoreResult[] }) {
  const reachedAL = results.filter((r) => r.after === "AL").length;
  return (
    <section lang="ko" className="card review-intro">
      <h2>안녕하세요, Danny Hong입니다.</h2>
      <p>
        저는 화상 수업과 AI 모의고사를 함께 활용해 OPIc을 가르칩니다. 수업에서 배운 표현을 실제 시험과
        비슷한 환경에서 직접 말해 보고, 부족한 부분을 확인해 다음 수업에서 보완합니다.
      </p>
      <ul>
        <li><strong>화상 수업</strong> 어디서든 온라인으로 저와 함께 말하기를 연습합니다.</li>
        <li><strong>AI 모의고사</strong> 40분 동안 15문항에 답하면 예상 등급과 답변별 피드백, 문장 교정을 받습니다.</li>
        <li><strong>단계별 코스</strong> 초급·중급·고급 코스가 각각 36개 레슨으로 구성되어 있습니다.</li>
        <li><strong>결과 확인</strong> 모의고사 결과와 학습 진도를 제가 직접 볼 수 있어, 수업에 바로 반영할 수 있습니다.</li>
      </ul>
      {results.length > 0 && (
        <p className="review-intro-result">
          아래 성적을 공개한 수강생 {results.length}명 중 <strong>{reachedAL}명이 AL을 달성</strong>했습니다.
        </p>
      )}
      <p className="review-meta">AI 예상 등급은 연습용 참고 자료이며 공식 OPIc 등급이 아닙니다. 결과는 개인마다 다를 수 있습니다.</p>
    </section>
  );
}
