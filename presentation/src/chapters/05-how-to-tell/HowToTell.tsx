import type { ChapterStepProps } from "../../registry/types";
import "./HowToTell.css";

function Step0() {
  return (
    <div className="ht-scene scene-pad">
      <header className="masthead">
        <span className="brand">初步判断</span>
        <span className="issue">Self-Screening</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="ht-center">
        <div className="kicker">听到这里</div>
        <h2 className="ht-title">
          你可以自己
          <br />
          <span className="ht-accent">大致对号入座</span>
        </h2>
        <div className="ht-hint">
          下面几条线索，帮你建立概念对照
        </div>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="ht-scene scene-pad">
      <header className="masthead">
        <span className="brand">重要声明</span>
        <span className="issue">Not a Diagnosis</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="ht-center">
        <div className="ht-warning card">
          <div className="ht-warning-badge label-mono">重要提醒</div>
          <div className="pull-quote ht-quote">
            这只是帮你建立概念，
            <span className="ht-accent">不是让你自己确诊。</span>
          </div>
          <p className="ht-warning-body">
            真正是不是臀上皮神经卡压，得医生查体来判断。
          </p>
        </div>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="ht-scene scene-pad">
      <header className="masthead">
        <span className="brand">查体线索</span>
        <span className="issue">Clinical Clues</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="ht-center">
        <div className="kicker">医生查体时会看什么</div>
        <div className="ht-clues">
          <div className="ht-clue card">
            <span className="ht-clue-num">01</span>
            <span className="ht-clue-title">特定点压痛</span>
            <span className="ht-clue-desc">按压腰臀交界处特定点有没有压痛</span>
          </div>
          <div className="ht-clue card">
            <span className="ht-clue-num">02</span>
            <span className="ht-clue-title">条索感</span>
            <span className="ht-clue-desc">局部能不能摸到紧张的条索状结构</span>
          </div>
          <div className="ht-clue card">
            <span className="ht-clue-num">03</span>
            <span className="ht-clue-title">牵拉诱发</span>
            <span className="ht-clue-desc">做特定的牵拉动作会不会诱发疼痛</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HowToTellChapter({ step }: ChapterStepProps) {
  if (step === 0) return <Step0 />;
  if (step === 1) return <Step1 />;
  if (step === 2) return <Step2 />;
  return null;
}
