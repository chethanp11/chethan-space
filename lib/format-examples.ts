// Measured with examples/compare.py, toon-format 1.2.0 and tiktoken 0.14.0 (o200k_base).
export const measurements = [
  {
    "slug": "queues",
    "title": "Payment queues",
    "prompt": "How many ACH items are outside the hold queue?",
    "answer": "Unknown. We received 12, but the held count is missing. Wire has nine outside the hold queue. That alone cannot prove settlement.",
    "json": "{\"queues\":[{\"desk\":\"Wire\",\"received\":15,\"held\":6},{\"desk\":\"ACH\",\"received\":12,\"held\":null}]}",
    "toon": "queues[2]{desk,received,held}:\n  Wire,15,6\n  ACH,12,null",
    "bytes": [
      92,
      56
    ],
    "tokens": [
      29,
      23
    ]
  },
  {
    "slug": "list",
    "title": "Alert counts",
    "prompt": "What is the middle value?",
    "answer": "It’s 2. The list already fits in seven JSON tokens. Adding a length marker costs two more.",
    "json": "[1,2,3]",
    "toon": "[3]: 1,2,3",
    "bytes": [
      7,
      10
    ],
    "tokens": [
      7,
      9
    ]
  },
  {
    "slug": "portfolio",
    "title": "50 desks",
    "prompt": "How many items at D37 are outside the hold queue?",
    "answer": "The row has 57 received and two held. That leaves 55. Check the desk ID too. Adjacent desks can have the same difference.",
    "json": "{\"queues\":[{\"desk\":\"D01\",\"received\":21,\"held\":1},{\"desk\":\"D02\",\"received\":22,\"held\":2},{\"desk\":\"D03\",\"received\":23,\"held\":3},{\"desk\":\"D04\",\"received\":24,\"held\":4},{\"desk\":\"D05\",\"received\":25,\"held\":0},{\"desk\":\"D06\",\"received\":26,\"held\":1},{\"desk\":\"D07\",\"received\":27,\"held\":2},{\"desk\":\"D08\",\"received\":28,\"held\":3},{\"desk\":\"D09\",\"received\":29,\"held\":4},{\"desk\":\"D10\",\"received\":30,\"held\":0},{\"desk\":\"D11\",\"received\":31,\"held\":1},{\"desk\":\"D12\",\"received\":32,\"held\":2},{\"desk\":\"D13\",\"received\":33,\"held\":3},{\"desk\":\"D14\",\"received\":34,\"held\":4},{\"desk\":\"D15\",\"received\":35,\"held\":0},{\"desk\":\"D16\",\"received\":36,\"held\":1},{\"desk\":\"D17\",\"received\":37,\"held\":2},{\"desk\":\"D18\",\"received\":38,\"held\":3},{\"desk\":\"D19\",\"received\":39,\"held\":4},{\"desk\":\"D20\",\"received\":40,\"held\":0},{\"desk\":\"D21\",\"received\":41,\"held\":1},{\"desk\":\"D22\",\"received\":42,\"held\":2},{\"desk\":\"D23\",\"received\":43,\"held\":3},{\"desk\":\"D24\",\"received\":44,\"held\":4},{\"desk\":\"D25\",\"received\":45,\"held\":0},{\"desk\":\"D26\",\"received\":46,\"held\":1},{\"desk\":\"D27\",\"received\":47,\"held\":2},{\"desk\":\"D28\",\"received\":48,\"held\":3},{\"desk\":\"D29\",\"received\":49,\"held\":4},{\"desk\":\"D30\",\"received\":50,\"held\":0},{\"desk\":\"D31\",\"received\":51,\"held\":1},{\"desk\":\"D32\",\"received\":52,\"held\":2},{\"desk\":\"D33\",\"received\":53,\"held\":3},{\"desk\":\"D34\",\"received\":54,\"held\":4},{\"desk\":\"D35\",\"received\":55,\"held\":0},{\"desk\":\"D36\",\"received\":56,\"held\":1},{\"desk\":\"D37\",\"received\":57,\"held\":2},{\"desk\":\"D38\",\"received\":58,\"held\":3},{\"desk\":\"D39\",\"received\":59,\"held\":4},{\"desk\":\"D40\",\"received\":60,\"held\":0},{\"desk\":\"D41\",\"received\":61,\"held\":1},{\"desk\":\"D42\",\"received\":62,\"held\":2},{\"desk\":\"D43\",\"received\":63,\"held\":3},{\"desk\":\"D44\",\"received\":64,\"held\":4},{\"desk\":\"D45\",\"received\":65,\"held\":0},{\"desk\":\"D46\",\"received\":66,\"held\":1},{\"desk\":\"D47\",\"received\":67,\"held\":2},{\"desk\":\"D48\",\"received\":68,\"held\":3},{\"desk\":\"D49\",\"received\":69,\"held\":4},{\"desk\":\"D50\",\"received\":70,\"held\":0}]}",
    "toon": "queues[50]{desk,received,held}:\n  D01,21,1\n  D02,22,2\n  D03,23,3\n  D04,24,4\n  D05,25,0\n  D06,26,1\n  D07,27,2\n  D08,28,3\n  D09,29,4\n  D10,30,0\n  D11,31,1\n  D12,32,2\n  D13,33,3\n  D14,34,4\n  D15,35,0\n  D16,36,1\n  D17,37,2\n  D18,38,3\n  D19,39,4\n  D20,40,0\n  D21,41,1\n  D22,42,2\n  D23,43,3\n  D24,44,4\n  D25,45,0\n  D26,46,1\n  D27,47,2\n  D28,48,3\n  D29,49,4\n  D30,50,0\n  D31,51,1\n  D32,52,2\n  D33,53,3\n  D34,54,4\n  D35,55,0\n  D36,56,1\n  D37,57,2\n  D38,58,3\n  D39,59,4\n  D40,60,0\n  D41,61,1\n  D42,62,2\n  D43,63,3\n  D44,64,4\n  D45,65,0\n  D46,66,1\n  D47,67,2\n  D48,68,3\n  D49,69,4\n  D50,70,0",
    "bytes": [
      1912,
      581
    ],
    "tokens": [
      655,
      410
    ]
  },
  {
    "slug": "mixed",
    "title": "Fraud events",
    "prompt": "Has a reviewer checked the alerts?",
    "answer": "The reviewed flag is false. The three objects have different keys, so there is no common table header to reuse.",
    "json": "[{\"channel\":\"ATM\"},{\"alerts\":20},{\"reviewed\":false}]",
    "toon": "[3]:\n  - channel: ATM\n  - alerts: 20\n  - reviewed: false",
    "bytes": [
      52,
      56
    ],
    "tokens": [
      15,
      21
    ]
  },
  {
    "slug": "codes",
    "title": "Card products",
    "prompt": "Which product explicitly shows zero holds?",
    "answer": "Debit card 0012 has zero holds. Keep the leading zeros and the comma in the name. Holds for 0013 are unknown.",
    "json": "{\"items\":[{\"code\":\"0012\",\"name\":\"Card, debit\",\"held\":0},{\"code\":\"0013\",\"name\":\"Card, credit\",\"held\":null}]}",
    "toon": "items[2]{code,name,held}:\n  \"0012\",\"Card, debit\",0\n  \"0013\",\"Card, credit\",null",
    "bytes": [
      107,
      79
    ],
    "tokens": [
      35,
      31
    ]
  },
  {
    "slug": "nested",
    "title": "Insurance claim",
    "prompt": "Is the claim review complete?",
    "answer": "No. Two files are present but complete is false. The shorter byte representation costs one extra token.",
    "json": "{\"claim\":{\"id\":\"C7\",\"files\":[{\"type\":\"bill\",\"pages\":2},{\"type\":\"form\",\"pages\":1}],\"review\":{\"team\":\"claims\",\"complete\":false}}}",
    "toon": "claim:\n  id: C7\n  files[2]{type,pages}:\n    bill,2\n    form,1\n  review:\n    team: claims\n    complete: false",
    "bytes": [
      127,
      108
    ],
    "tokens": [
      39,
      40
    ]
  }
];
