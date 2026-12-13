import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { getHouse } from '../data';
import { EntityLink, type Actions } from './panel';
import { StartIcon } from './start-icons';
import { choicesFor, newRound, ratingFor, type TriviaQuestion } from './trivia-questions';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

/**
 * Fashion Trivia: ten random multiple-choice questions from the bank in
 * trivia-questions.ts. Answering (A–D or 1–4 on the keyboard) locks the choice,
 * marks the right answer and shows the fact behind it; Next Question (Enter)
 * moves on, and the last one shows the score with Play Again.
 */
export function TriviaContent({ onSelect, onClose }: Pick<Actions, 'onSelect'> & { onClose: () => void }) {
  const [round, setRound] = useState<TriviaQuestion[]>(() => newRound());
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const question = round[index] as TriviaQuestion | undefined;
  const choices = useMemo(() => question ? choicesFor(question) : [], [question]);
  const next = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const finished = !question;
  useEffect(() => { (picked ? next : first).current?.focus(); }, [picked, index]);

  const answer = (choice: string) => {
    if (!question || picked) return;
    setPicked(choice);
    if (choice === question.answer) setScore((s) => s + 1);
  };
  const advance = () => { setPicked(null); setIndex((i) => i + 1); };
  const restart = () => { setRound(newRound()); setIndex(0); setPicked(null); setScore(0); };
  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.key.length !== 1) return;
    const key = event.key.toUpperCase();
    const at = Math.max('ABCD'.indexOf(key), '1234'.indexOf(key));
    if (at >= 0 && choices[at] && !picked) { event.preventDefault(); answer(choices[at]); }
  };

  if (finished) return <div className="trivia">
    <div className="trivia-panel trivia-done">
      <div className="trivia-strip"><StartIcon name="trivia" size={32} className="trivia-icon" /></div>
      <div className="trivia-body" role="status">
        <p className="trivia-heading">Round complete</p>
        <p className="trivia-score">You scored <b>{score}</b> out of {round.length}.</p>
        <p>{ratingFor(score, round.length)}</p>
      </div>
    </div>
    <div className="trivia-footer">
      <span />
      <span className="trivia-buttons">
        <button type="button" ref={first} onClick={restart}>Play Again</button>
        <button type="button" onClick={onClose}>Close</button>
      </span>
    </div>
  </div>;

  const right = picked === question.answer;
  const house = getHouse(question.house);
  return <div className="trivia" onKeyDown={keys}>
    <div className="trivia-panel">
      <div className="trivia-strip"><StartIcon name="trivia" size={32} className="trivia-icon" /></div>
      <div className="trivia-body">
        <p className="trivia-progress">Question {index + 1} of {round.length}<span>Score: {score}</span></p>
        <p className="trivia-question" id="trivia-question">{question.question}</p>
        <div className="trivia-choices" role="group" aria-labelledby="trivia-question">
          {choices.map((choice, i) => {
            const state = !picked ? undefined : choice === question.answer ? 'right' : choice === picked ? 'wrong' : 'other';
            return <button type="button" key={choice} ref={i === 0 ? first : undefined} className={`trivia-choice${state ? ` ${state}` : ''}`}
              disabled={!!picked && state === 'other'} aria-pressed={picked ? choice === picked : undefined} onClick={() => answer(choice)}>
              <span className="trivia-letter">{LETTERS[i]}.</span> {choice}
              {state === 'right' && <span className="trivia-mark" aria-label="correct answer"> ✓</span>}
              {state === 'wrong' && <span className="trivia-mark" aria-label="your answer"> ✗</span>}
            </button>;
          })}
        </div>
        {picked && <div className={`trivia-result ${right ? 'right' : 'wrong'}`} role="status">
          <p className="trivia-verdict">{right ? 'Correct!' : <>Wrong. The answer is <b>{question.answer}</b>.</>}</p>
          <p>{question.fact}</p>
          {house && <p className="trivia-more">More about <EntityLink kind="house" id={house.id} onSelect={onSelect}>{house.name}</EntityLink></p>}
        </div>}
      </div>
    </div>
    <div className="trivia-footer">
      <span className="trivia-hint">{picked ? '' : 'Pick an answer, or press A–D.'}</span>
      <span className="trivia-buttons">
        <button type="button" ref={next} disabled={!picked} onClick={advance}>{index + 1 < round.length ? 'Next Question' : 'See Score'}</button>
        <button type="button" onClick={onClose}>Close</button>
      </span>
    </div>
  </div>;
}
