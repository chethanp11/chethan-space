'use client';

import { useState } from 'react';
import type { Decision } from '@/lib/perspectives';
import { Icon } from './icons';

export function DecisionPath({ question, options }: Pick<Decision, 'question' | 'options'>) {
  const [index, select] = useState(0);
  const [, first, second, result, explanation] = options[index];
  return (
    <figure className="not-prose decision-path">
      <h3>{question}</h3>
      <div className="case-options" role="group" aria-label={question}>
        {options.map(([choice], i) => (
          <button key={choice} type="button" aria-pressed={i === index} onClick={() => select(i)}>{choice}</button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        <ol className="decision-nodes">
          {[first, second, result].map((value, i) => (
            <li key={i}>
              <span>{['Start', 'Check', 'Result'][i]}</span>
              <strong>{value}</strong>
              {i < 2 && <Icon name="arrow" />}
            </li>
          ))}
        </ol>
        <p>{explanation}</p>
      </div>
    </figure>
  );
}
