'use strict';

const weatherLessons = [
  {
    "id": "met-101-humidity",
    "title": "Relative Humidity and Dew Point",
    "theme": "humidity",
    "intro": "Compare the temperature and dew point through a night with no added moisture.",
    "heading": "Why does dew form as air cools?",
    "opening": "",
    "notes": [],
    "labTitle": "Cool the same air parcel",
    "instructions": "Keep the dew point at 12°C and compare the three temperatures.",
    "states": [
      {
        "label": "Evening · 24°C",
        "detail": "The temperature is 12°C above the dew point and relative humidity is about 47%.",
        "values": [
          24,
          12,
          47
        ]
      },
      {
        "label": "Early morning · 16°C",
        "detail": "The spread shrinks to 4°C and relative humidity rises to about 77%.",
        "values": [
          16,
          12,
          77
        ]
      },
      {
        "label": "Before sunrise · 12°C",
        "detail": "The air reaches its dew point. Further cooling can cause condensation.",
        "values": [
          12,
          12,
          100
        ]
      }
    ],
    "caption": "The values are rounded. Pressure and water vapor stay fixed until saturation.",
    "takeaway": [
      "Grass can cool before the air at sensor height",
      "Dew can form on cooler grass while the station still reports a temperature above the dew point."
    ],
    "sources": [
      [
        "NOAA · Station Plot Symbols",
        "https://www.weather.gov/arx/why_dewpoint_vs_humidity"
      ]
    ],
    "questions": [
      {
        "prompt": "How does relative humidity change from 24°C to 16°C? Was vapor added?",
        "points": 2,
        "answer": "It rises from about 47% to 77%. No vapor was added.",
        "rubric": "1 point for the rise; 1 for no added vapor."
      },
      {
        "prompt": "Air is 19°C with a dew point of 12°C. How much cooling is needed, and what is the humidity at saturation?",
        "points": 3,
        "answer": "7°C of cooling brings air to 12°C and about 100% relative humidity.",
        "rubric": "1 point each for 7°C, 12°C and about 100%."
      },
      {
        "prompt": "Stations with the same dew point report 16°C and 24°C. Which has higher relative humidity, and why?",
        "points": 3,
        "answer": "The 16°C station is closer to the dew point and has a lower saturation vapor pressure.",
        "rubric": "1 point each for the station, smaller spread and lower saturation vapor pressure."
      }
    ]
  },
  {
    "id": "met-101-clouds",
    "title": "Clouds and Precipitation",
    "theme": "clouds",
    "intro": "Follow a moist parcel upward, then follow the particles that fall out of its cloud.",
    "heading": "Does a cloud mean rain has reached the ground?",
    "opening": "",
    "notes": [],
    "labTitle": "From rising parcel to surface rain",
    "instructions": "Compare when droplets first form with when rain reaches the ground.",
    "states": [
      {
        "label": "Rising air",
        "detail": "Lower surrounding pressure lets the parcel expand and cool. It has not yet reached saturation.",
        "values": [
          false,
          false
        ]
      },
      {
        "label": "Cloud formation",
        "detail": "At saturation, droplets can form and make the cloud visible.",
        "values": [
          true,
          false
        ]
      },
      {
        "label": "Surface precipitation",
        "detail": "Some droplets collide, merge, and grow enough to reach the ground.",
        "values": [
          true,
          true
        ]
      }
    ],
    "caption": "The diagram shows one warm-cloud pathway. Ice can also contribute to precipitation.",
    "takeaway": [
      "A streak can vanish before reaching the ground",
      "Precipitation falling into dry air can evaporate before reaching a rain gauge."
    ],
    "sources": [
      [
        "NOAA · How Clouds Form",
        "https://www.noaa.gov/jetstream/clouds/how-clouds-form"
      ],
      [
        "NOAA · Precipitation",
        "https://www.weather.gov/crp/weather_education"
      ],
      [
        "NOAA · Clouds and Precipitation",
        "https://marine.weather.gov/glossary.php?word=virga"
      ]
    ],
    "questions": [
      {
        "prompt": "Why does rising moist air cool, and when can cloud droplets form?",
        "points": 2,
        "answer": "It expands and cools at lower pressure. At saturation, water vapor can condense.",
        "rubric": "1 point for expansion and cooling; 1 for saturation and condensation."
      },
      {
        "prompt": "How can tiny warm-cloud droplets become rain that reaches the ground?",
        "points": 3,
        "answer": "Droplets collide, coalesce and grow, then fall without evaporating completely.",
        "rubric": "1 point each for coalescence, growth and surviving to the surface."
      },
      {
        "prompt": "Streaks below a cloud vanish above dry ground. What is this, and why can it happen?",
        "points": 3,
        "answer": "Virga. Falling particles can evaporate in dry air before reaching the ground.",
        "rubric": "1 point each for dry air, evaporation before arrival and virga."
      }
    ]
  },
  {
    "id": "met-101-fronts",
    "title": "Air Masses and Fronts",
    "theme": "fronts",
    "intro": "Compare cold, warm and stationary fronts and track the air that rises.",
    "heading": "Which air mass is advancing?",
    "opening": "",
    "notes": [],
    "labTitle": "Read three front types",
    "instructions": "Use the symbols to identify which air advances and where lift may occur.",
    "states": [
      {
        "label": "Cold front △",
        "detail": "Colder air advances from the left and lifts warmer air along a relatively steep boundary.",
        "values": [
          "cold"
        ]
      },
      {
        "label": "Warm front ◠",
        "detail": "Advancing warm air glides over the colder air ahead. A broad area can rise.",
        "values": [
          "warm"
        ]
      },
      {
        "label": "Stationary front △◠",
        "detail": "The boundary moves very little. Triangles and semicircles alternate on opposite sides.",
        "values": [
          "stationary"
        ]
      }
    ],
    "caption": "The diagram exaggerates slopes. Actual cloud and precipitation patterns vary.",
    "takeaway": [
      "Front names describe relative temperatures",
      "A summer cold front can bring air that still feels warm. What matters is that it is cooler than the air ahead."
    ],
    "sources": [
      [
        "NOAA · Air Masses",
        "https://www.noaa.gov/jetstream/synoptic/air-masses"
      ],
      [
        "NOAA · Weather Maps",
        "https://www.noaa.gov/jetstream/wxmaps"
      ]
    ],
    "questions": [
      {
        "prompt": "Define air mass and front.",
        "points": 2,
        "answer": "An air mass is a broad body of air with similar temperature and moisture. A front is a boundary between air masses.",
        "rubric": "1 point for each definition."
      },
      {
        "prompt": "Blue triangles point east. Name the front, its direction and the advancing air.",
        "points": 3,
        "answer": "A cold front moves east as cooler air advances.",
        "rubric": "1 point each for cold front, east and cooler air."
      },
      {
        "prompt": "Why can a wide cloud shield form ahead of a warm front?",
        "points": 3,
        "answer": "Warm air rises gradually over colder air. If it cools to saturation, clouds can form over a broad area.",
        "rubric": "1 point each for the air that rises, broad gradual ascent and saturation."
      }
    ]
  },
  {
    "id": "met-101-map",
    "title": "Reading a Surface Weather Map",
    "theme": "map",
    "intro": "Read the pressure pattern, locate the front and compare two station plots.",
    "heading": "What does this map actually tell you?",
    "opening": "",
    "notes": [],
    "labTitle": "Build the map layer by layer",
    "instructions": "Switch between pressure, front symbols and station observations.",
    "states": [
      {
        "label": "1 · Pressure",
        "detail": "A low lies to the northeast and a high to the southwest. The isobars are closer around B.",
        "values": [
          0
        ]
      },
      {
        "label": "2 · Add the front",
        "detail": "Cold-front triangles point east. A is behind the front and B is ahead.",
        "values": [
          1
        ]
      },
      {
        "label": "3 · Add stations",
        "detail": "The temperature–dew point spread is 10°C at A and 2°C at B.",
        "values": [
          2
        ]
      }
    ],
    "caption": "This is a simplified fictional surface analysis. Its spacing is illustrative.",
    "takeaway": [
      "Observations are a starting point for forecasts",
      "A small temperature–dew point spread provides a moisture clue. It does not give the time rain will start."
    ],
    "sources": [
      [
        "NOAA · Weather Maps",
        "https://www.noaa.gov/jetstream/wxmaps"
      ],
      [
        "NOAA · Station Plot Symbols",
        "https://www.wpc.ncep.noaa.gov/dailywxmap/wxsymbols.html"
      ]
    ],
    "questions": [
      {
        "prompt": "Where is stronger wind more likely, A or B? Give a map clue.",
        "points": 2,
        "answer": "B has closer isobars at the same pressure interval.",
        "rubric": "1 point for B and 1 for isobar spacing."
      },
      {
        "prompt": "Is B ahead of or behind the front? Name the front and its direction.",
        "points": 3,
        "answer": "B lies ahead of an eastbound cold front.",
        "rubric": "1 point each for ahead, cold front and east."
      },
      {
        "prompt": "Calculate the temperature–dew point spread at each station. Which is closer to saturation?",
        "points": 3,
        "answer": "A: 11−1 = 10°C. B: 18−16 = 2°C. B is closer to saturation.",
        "rubric": "1 point for each calculation and 1 for identifying B."
      }
    ]
  }
];
