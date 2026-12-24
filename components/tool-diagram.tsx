import Image from 'next/image';

const diagrams = {
  delivery: {
    height: 409,
    title: 'One replacement card, three different lifetimes',
    steps: [
      ['Card C42', 'Branch pickup applies to one card. Keep the instruction with its service request.'],
      ['Monday’s session', 'Clear both versions of the arrival time. Check dispatch again on Thursday.'],
      ['Approved copy', 'Keep the text preference for 30 days for the same tenant, owner and agent.']
    ]
  },
  packing: {
    height: 391,
    title: 'Which evidence fits in 512 bytes?',
    steps: [
      ['241 bytes', 'The 9 am checkpoint fits first.'],
      ['512 bytes', 'Adding the notification preference costs another 271 bytes.'],
      ['789 bytes', 'The pickup note would exceed the limit. Keep its reference for a separate lookup.']
    ]
  },
  selection: {
    height: 425,
    title: 'How automatic format selection works',
    steps: [
      ['Parse once', 'Reject invalid input. Keep compact JSON and encode a copy as TOON.'],
      ['Check the round trip', 'Decode and compare the values. If the TOON check fails, use JSON.'],
      ['Measure both', 'Choose TOON only when it saves at least the minimum in the selected unit.']
    ]
  },
  payloads: {
    height: 402,
    title: 'Which format takes fewer tokens?',
    steps: [
      ['Two payment desks', '29 tokens in JSON, 23 in TOON. TOON saves six.'],
      ['Three numbers', '7 tokens in JSON, 9 in TOON. JSON saves two.'],
      ['Measurement', 'o200k_base, payload only. These examples require a saving of at least one token.']
    ]
  }
};

export function ToolDiagram({ name }: { name: keyof typeof diagrams }) {
  const { height, title, steps } = diagrams[name];
  const src = `/images/tools/${name}.svg`;
  return (
    <figure className="not-prose tool-diagram">
      <Image unoptimized width={900} height={height} src={src} alt={title + '. ' + steps.flat().join(' ')} />
      <div>
        <h3>{title}</h3>
        <ol>{steps.map(([key, note]) => <li key={key}><b>{key}</b>{note}</li>)}</ol>
      </div>
      <a href={src} className="more" target="_blank" rel="noopener noreferrer">Open full diagram →</a>
    </figure>
  );
}
