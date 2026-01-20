import { useState } from "react";
import "./App.css";

const phrases = [
  "ไม่",
  "ม่ายจิงหรอ?",
  "เค้าเสียใจนะ",
  "จิงจิงหย๋อ",
  "น๊าาาาาา",
  "ม่ายยเอา",
  "อย่าตอบม่ายเยยย :(",
];

function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  function getNoButtonText() {
    return phrases[Math.min(noCount, phrases.length - 1)];
  }

  return (
    <div className="val-container">
      {" "}
      {yesPressed ? (
        <>
          <img
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
            alt="yes-pic"
          />
          <div className="val-text">
            เป็นแฟนกานนแย้วน๊าา อิอิ เค้าจาไม่ทำให้คิดผิดที่เลือกเค้า อิอิ
            จุ๊บบบบบ
          </div>
        </>
      ) : (
        <>
          <img
            src="https://media.tenor.com/vknNeIAWurIAAAAi/tkthao219-bear.gif"
            alt="bear-asking"
          />
          <div className="val-text">เฟรชเฟรชเป็นแฟนกานนนนะ?</div>
          <div>
            <button
              className="button yes-button"
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              เป็นอยู่แย้วว
            </button>
            <button
              onClick={() => setNoCount(noCount + 1)}
              className="button no-button"
            >
              {getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
export default App;
