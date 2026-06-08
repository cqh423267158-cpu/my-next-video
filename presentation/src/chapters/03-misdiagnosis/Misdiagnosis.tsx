import type { ChapterStepProps } from "../../registry/types";
import "./Misdiagnosis.css";

function Step0() {
  return (
    <div className="md-scene scene-pad">
      <header className="masthead">
        <span className="brand">误诊名单</span>
        <span className="issue">Differential Diagnosis</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="md-center">
        <div className="kicker">为什么老被当成别的问题</div>
        <h2 className="md-why">
          疼的位置和这些病
          <br />
          <span className="md-why-accent">全都重叠</span>
        </h2>
        <div className="md-tags">
          <span className="md-tag">腰椎间盘突出</span>
          <span className="md-tag">梨状肌综合征</span>
          <span className="md-tag">骶髂关节紊乱</span>
          <span className="md-tag">腰肌劳损</span>
        </div>
        <p className="md-why-desc">
          患者来了就说“屁股疼”“腰腿疼”，医生稍不仔细，就往常见的病名上靠了。
        </p>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="md-scene scene-pad">
      <header className="masthead">
        <span className="brand">对比 · 上</span>
        <span className="issue">Lumbar Disc vs Piriformis</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="md-compare-grid">
        <div className="md-compare-col">
          <div className="md-compare-header">
            <span className="label-mono">A</span>
            <span className="md-compare-title">腰突</span>
          </div>
          <ul className="md-compare-list">
            <li>往往伴有下肢麻木、无力</li>
            <li>咳嗽打喷嚏可能窜痛</li>
            <li>严重时脚背往上勾都费劲</li>
          </ul>
          <div className="md-compare-divider" />
          <div className="md-compare-header">
            <span className="label-mono">B</span>
            <span className="md-compare-title">梨状肌综合征</span>
          </div>
          <ul className="md-compare-list">
            <li>疼的位置更深，在屁股中间偏深处</li>
            <li>常伴有坐骨神经的张力表现</li>
          </ul>
        </div>

        <div className="md-vs">vs</div>

        <div className="md-compare-col md-compare-target">
          <div className="md-compare-header">
            <span className="label-mono">?</span>
            <span className="md-compare-title">臀上皮神经卡压</span>
          </div>
          <ul className="md-compare-list">
            <li>一般没有肌力下降，麻木也不明显</li>
            <li>主要是局部的刺痛和酸胀</li>
            <li>疼得更浅、更靠上外侧</li>
            <li>按压腰臀交界处常有明确痛点</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="md-scene scene-pad">
      <header className="masthead">
        <span className="brand">对比 · 下</span>
        <span className="issue">Sacroiliac vs Strain</span>
      </header>
      <hr className="rule" style={{ marginTop: "var(--space-5)" }} />

      <div className="md-compare-grid">
        <div className="md-compare-col">
          <div className="md-compare-header">
            <span className="label-mono">C</span>
            <span className="md-compare-title">骶髂关节问题</span>
          </div>
          <ul className="md-compare-list">
            <li>位置更偏下，靠近骶骨和尾骨周围</li>
            <li>单腿站立、上下楼梯时明显</li>
          </ul>
          <div className="md-compare-divider" />
          <div className="md-compare-header">
            <span className="label-mono">D</span>
            <span className="md-compare-title">腰肌劳损</span>
          </div>
          <ul className="md-compare-list">
            <li>疼在腰杆子的两侧肌肉</li>
            <li>不往屁股上外侧放射</li>
          </ul>
        </div>

        <div className="md-vs">vs</div>

        <div className="md-compare-col md-compare-target">
          <div className="md-compare-header">
            <span className="label-mono">?</span>
            <span className="md-compare-title">臀上皮神经卡压</span>
          </div>
          <ul className="md-compare-list">
            <li>位置在腰臀交界上外侧</li>
            <li>久坐起身瞬间最难受</li>
            <li>按压髂嵴下方常有条索感</li>
            <li>放射不过膝，无小腿症状</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function MisdiagnosisChapter({ step }: ChapterStepProps) {
  if (step === 0) return <Step0 />;
  if (step === 1) return <Step1 />;
  if (step === 2) return <Step2 />;
  return null;
}
