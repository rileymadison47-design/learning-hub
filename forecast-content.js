'use strict';

const forecastLessons = [
  {
    "id": "met-101-radar",
    "title": "Reading Weather Radar",
    "theme": "radar",
    "intro": "Distinguish reflectivity, estimated rainfall and gauge totals.",
    "heading": "What a radar samples",
    "opening": "",
    "notes": [],
    "labTitle": "Explore Reading Weather Radar",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "14:00 · Reflectivity",
        "detail": "The strongest echo is near station A, west of B.",
        "values": [
          0
        ]
      },
      {
        "label": "14:20 · Reflectivity",
        "detail": "The echo has moved east, toward B.",
        "values": [
          1
        ]
      },
      {
        "label": "14:20 · Surface gauge",
        "detail": "Radar shows an echo aloft near B. The gauge recorded 0.0 mm over the last 20 minutes.",
        "values": [
          2
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Convert motion to speed",
      "About 45 km/h east. The band could weaken, shift or evaporate before reaching the ground."
    ],
    "sources": [
      [
        "NOAA · Weather radar",
        "https://www.noaa.gov/jetstream/reflectivity"
      ],
      [
        "NWS · Radar rainfall estimates",
        "https://www.weather.gov/abrfc/pcpn_methods"
      ]
    ],
    "questions": [
      {
        "prompt": "Which direction did the echo move, and how far apart are the frames?",
        "points": 2,
        "answer": "East; 20 minutes.",
        "rubric": "One point for each."
      },
      {
        "prompt": "What produces reflectivity? Give two reasons it cannot determine exact surface rainfall.",
        "points": 3,
        "answer": "Returned radar energy. Particle properties vary, and precipitation may change below the beam.",
        "rubric": "One point for the signal and each limitation."
      },
      {
        "prompt": "What did B record? Give a possible reason for the difference and a way to check.",
        "points": 3,
        "answer": "0.0 mm. Rain may evaporate below the beam. Check nearby gauges or a lower scan.",
        "rubric": "One point for each."
      }
    ]
  },
  {
    "id": "met-101-satellite",
    "title": "Reading Satellite Imagery",
    "theme": "satellite",
    "intro": "Compare visible and infrared imagery and check precipitation independently.",
    "heading": "Know the signal",
    "opening": "",
    "notes": [],
    "labTitle": "Explore Reading Satellite Imagery",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "Day · Visible",
        "detail": "Cloud and snow both reflect sunlight strongly.",
        "values": [
          0
        ]
      },
      {
        "label": "Day · Infrared",
        "detail": "The cloud top displays −45°C and the mountain surface −5°C.",
        "values": [
          1
        ]
      },
      {
        "label": "Night · Infrared",
        "detail": "The cloud still displays −45°C despite the lack of sunlight.",
        "values": [
          2
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Combine three observations",
      "Track the cloud with infrared; check radar and surface gauges for precipitation."
    ],
    "sources": [
      [
        "NOAA · Satellite imagery",
        "https://www.nesdis.noaa.gov/imagery/interactive-maps/how-use-the-interactive-satellite-maps"
      ]
    ],
    "questions": [
      {
        "prompt": "What signal does visible imagery use, and what two features appear bright?",
        "points": 2,
        "answer": "Reflected sunlight. Cloud and snow on the mountain.",
        "rubric": "One point for the signal and one for both features."
      },
      {
        "prompt": "How can the satellite see the cloud at night, and what temperature does it show?",
        "points": 3,
        "answer": "It detects emitted infrared radiation. The cloud top displays −45°C.",
        "rubric": "Credit emitted infrared, nighttime operation and the temperature."
      },
      {
        "prompt": "What does a cold cloud top suggest? How would you confirm surface rain?",
        "points": 3,
        "answer": "It may be high in the troposphere. Check radar and gauges.",
        "rubric": "One point each for height, radar and gauge."
      }
    ]
  },
  {
    "id": "met-101-models",
    "title": "Forecast Models and Ensembles",
    "theme": "models",
    "intro": "Explain model initialization and compare ensemble spread with forecast accuracy.",
    "heading": "Start with an estimated atmosphere",
    "opening": "",
    "notes": [],
    "labTitle": "Explore Forecast Models and Ensembles",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "Single run",
        "detail": "One forecast gives 15°C without describing other possible outcomes.",
        "values": [
          [
            15
          ]
        ]
      },
      {
        "label": "Tight ensemble",
        "detail": "13, 14, 15, 16 and 17°C. Mean 15°C; range 4°C.",
        "values": [
          [
            13,
            14,
            15,
            16,
            17
          ]
        ]
      },
      {
        "label": "Wide ensemble",
        "detail": "9, 12, 15, 18 and 21°C. Mean 15°C; range 12°C.",
        "values": [
          [
            9,
            12,
            15,
            18,
            21
          ]
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Report a split forecast",
      "The mean is 15:00, but no member predicts that time. Two predict early afternoon and one predicts evening."
    ],
    "sources": [
      [
        "NOAA · Forecast models",
        "https://www.ecmwf.int/en/about/media-centre/focus/2017/fact-sheet-ensemble-weather-forecasting"
      ]
    ],
    "questions": [
      {
        "prompt": "How do you construct an ensemble?",
        "points": 2,
        "answer": "Vary the initial state or model settings and run the forecast multiple times.",
        "rubric": "One point for variation and one for repeated runs."
      },
      {
        "prompt": "Find the low, high and range in the wide ensemble.",
        "points": 3,
        "answer": "9°C, 21°C and 12°C.",
        "rubric": "One point each."
      },
      {
        "prompt": "Why do equal means not imply identical forecasts? What is a limitation of close agreement?",
        "points": 3,
        "answer": "The spreads are 4°C and 12°C. Closely agreeing members can still share an error.",
        "rubric": "One point for each range and one for shared error."
      }
    ]
  },
  {
    "id": "met-101-probability",
    "title": "Probability of Precipitation",
    "theme": "probability",
    "intro": "Read probability with its location, valid time and threshold.",
    "heading": "Define the event",
    "opening": "",
    "notes": [],
    "labTitle": "Explore Probability of Precipitation",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "A · Afternoon",
        "detail": "Station A, 14:00–18:00, 40%.",
        "values": [
          "A · 14–18:00",
          40,
          "Measurable precipitation"
        ]
      },
      {
        "label": "B · Afternoon",
        "detail": "Station B, 14:00–18:00, 70%. Same period, different place.",
        "values": [
          "B · 14–18:00",
          70,
          "Measurable precipitation"
        ]
      },
      {
        "label": "A · Evening",
        "detail": "Station A, 18:00–22:00, 40%. The afternoon and evening probabilities cannot simply be added.",
        "values": [
          "A · 18–22:00",
          40,
          "Measurable precipitation"
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Compare a textbook assumption with a real forecast",
      "1−0.6² = 64% under independence. Without the joint information, neither 64% nor 80% is established."
    ],
    "sources": [
      [
        "NWS · Probability of precipitation",
        "https://www.weather.gov/bgm/forecast_terms"
      ]
    ],
    "questions": [
      {
        "prompt": "What place and period does A's afternoon 40% apply to?",
        "points": 2,
        "answer": "Station A, 14:00–18:00.",
        "rubric": "One point for each."
      },
      {
        "prompt": "Interpret A's afternoon probability using the example threshold.",
        "points": 3,
        "answer": "A has a 40% chance of at least 0.01 inch of precipitation during 14:00–18:00.",
        "rubric": "One point each for location/time, the threshold and probability."
      },
      {
        "prompt": "Can you add the afternoon and evening values to get 80%? Do they give the amount?",
        "points": 3,
        "answer": "No. It can rain in both periods, and the forecasts give the likelihood of a threshold being met.",
        "rubric": "One point each for no, overlapping outcomes and the distinction from amount."
      }
    ]
  }
];
