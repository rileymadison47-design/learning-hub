'use strict';

const synthesisLessons = [
  {
    "id": "met-101-circulation",
    "theme": "circulation",
    "title": "Global Atmospheric Circulation",
    "intro": "Connect uneven heating and rotation to average circulation.",
    "heading": "Tropical ascent",
    "opening": "",
    "notes": [],
    "labTitle": "Explore Global Atmospheric Circulation",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "Hadley · 0–30°",
        "detail": "Average ascent near the equator and descent near 30°.",
        "values": [
          0
        ]
      },
      {
        "label": "Ferrel · 30–60°",
        "detail": "The idealized midlatitude cell has ascent near 60° and descent near 30°.",
        "values": [
          1
        ]
      },
      {
        "label": "Polar · 60–90°",
        "detail": "Average ascent near 60° and descent close to the pole.",
        "values": [
          2
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Read a shifting rain belt",
      "Average rain opportunities may increase in July. Tomorrow's weather still depends on the current convergence and individual systems."
    ],
    "sources": [
      [
        "NOAA · Global circulation",
        "https://www.noaa.gov/jetstream/global/global-atmospheric-circulations"
      ]
    ],
    "questions": [
      {
        "prompt": "Where does air rise and sink in the idealized Hadley cell?",
        "points": 2,
        "answer": "Rises near the equator and sinks near 30°.",
        "rubric": "One point for each."
      },
      {
        "prompt": "Which cell includes 45°N? Where are its vertical branches?",
        "points": 3,
        "answer": "Ferrel. Ascent near 60° and descent near 30°.",
        "rubric": "One point each."
      },
      {
        "prompt": "Which way does near-surface air move in the polar cell? Can this model predict tomorrow at one city?",
        "points": 3,
        "answer": "From the pole toward about 60°. The average circulation alone cannot predict local weather tomorrow.",
        "rubric": "Credit direction, the model's average nature and the need for current evidence."
      }
    ]
  },
  {
    "id": "met-101-jet",
    "theme": "jet",
    "title": "The Jet Stream and Weather Systems",
    "intro": "Locate the jet core and interpret upper-air patterns without treating them as surface observations.",
    "heading": "Find the wind maximum",
    "opening": "",
    "notes": [],
    "labTitle": "Explore The Jet Stream and Weather Systems",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "Nearly west to east",
        "detail": "The upper-level flow is mostly west to east.",
        "values": [
          0
        ]
      },
      {
        "label": "Southward bend",
        "detail": "The wind ribbon dips south in this simplified trough.",
        "values": [
          1
        ]
      },
      {
        "label": "Northward bend",
        "detail": "The wind ribbon bends north in this simplified ridge.",
        "values": [
          2
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Separate surface and upper-air evidence",
      "Check local surface wind and pressure for gusts, and front position and radar motion for rain timing."
    ],
    "sources": [
      [
        "NOAA · Jet streams",
        "https://www.noaa.gov/jetstream/global/jet-stream"
      ],
      [
        "NOAA · Upper-air charts",
        "https://www.noaa.gov/jetstream/upper-air-charts/longwaves-and-shortwaves"
      ]
    ],
    "questions": [
      {
        "prompt": "Where is a midlatitude jet, and which way does it generally flow?",
        "points": 2,
        "answer": "Near the upper troposphere or tropopause, generally west to east.",
        "rubric": "One point each."
      },
      {
        "prompt": "Name the southward dip and northward bulge in this diagram.",
        "points": 3,
        "answer": "Trough and ridge, respectively. The middle of the trough dips south.",
        "rubric": "One point each for both terms and the direction."
      },
      {
        "prompt": "Why can't an upper-air jet map alone give the local surface wind and the exact track of a low?",
        "points": 3,
        "answer": "It describes a different level. Friction and terrain affect surface winds. Check matched surface maps for actual track.",
        "rubric": "One point each for the level, a surface factor and additional evidence."
      }
    ]
  },
  {
    "id": "met-101-cyclone",
    "theme": "cyclone",
    "title": "Midlatitude Cyclones and Fronts",
    "intro": "Use station changes and maps to diagnose frontal passage.",
    "heading": "Locate the low and boundaries separately",
    "opening": "",
    "notes": [],
    "labTitle": "Explore Midlatitude Cyclones and Fronts",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "Frontal wave",
        "detail": "The air-mass boundary bends and a low develops nearby.",
        "values": [
          0
        ]
      },
      {
        "label": "Developed fronts",
        "detail": "Cold and warm fronts bound a warm sector.",
        "values": [
          1
        ]
      },
      {
        "label": "Occlusion",
        "detail": "The fronts meet near the low and some warm air is lifted above the surface.",
        "values": [
          2
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Diagnose a passage",
      "Cold-front passage near 15:00 fits. Check nearby stations and the analysed front."
    ],
    "sources": [
      [
        "NOAA · Midlatitude cyclones",
        "https://www.noaa.gov/jetstream/synoptic/norwegian-cyclone-model"
      ],
      [
        "NOAA · Fronts",
        "https://www.noaa.gov/jetstream/wxmaps"
      ]
    ],
    "questions": [
      {
        "prompt": "Where are the low and warm sector in the developed stage?",
        "points": 2,
        "answer": "The low is marked L. The warm sector lies between the cold and warm fronts.",
        "rubric": "One point each."
      },
      {
        "prompt": "How can an occlusion form? What happens to the warm air?",
        "points": 3,
        "answer": "A cold front catches a warm front, lifting some warm air from the surface.",
        "rubric": "Credit the two fronts and the lifting."
      },
      {
        "prompt": "Describe the occluded-front symbol and how you would check for rain.",
        "points": 3,
        "answer": "Alternating triangles and semicircles on the same side. Use radar or surface observations to check precipitation.",
        "rubric": "Credit the symbol, acknowledging its limit and a suitable observation."
      }
    ]
  },
  {
    "id": "met-101-case",
    "theme": "case",
    "title": "Case Study: Rain Approaching from the West",
    "intro": "Write a briefing that separates observations, assumptions and updates.",
    "heading": "Set the clock and location",
    "opening": "",
    "notes": [],
    "labTitle": "Explore Case Study: Rain Approaching from the West",
    "instructions": "Switch scenarios and compare the evidence.",
    "states": [
      {
        "label": "14:00 · Surface map",
        "detail": "Station A is ahead of an eastbound cold front.",
        "values": [
          0
        ]
      },
      {
        "label": "14:00–14:20 · Radar",
        "detail": "The band moved toward A but remains west. A measured 0.0 mm through 14:20.",
        "values": [
          1
        ]
      },
      {
        "label": "15:00–18:00 · Forecast",
        "detail": "A has a 60% chance of threshold precipitation. This card gives neither the total nor exact start time.",
        "values": [
          2
        ]
      }
    ],
    "caption": "Illustrative scenarios for comparing weather data.",
    "takeaway": [
      "Update the estimate",
      "15 km/h implies around 18:00 if it keeps moving toward town. Check the next radar frame and upstream gauges."
    ],
    "sources": [
      [
        "NOAA · Weather maps",
        "https://www.noaa.gov/jetstream/wxmaps"
      ],
      [
        "NOAA · Radar",
        "https://www.noaa.gov/jetstream/reflectivity"
      ],
      [
        "NWS · Probability of precipitation",
        "https://www.weather.gov/bgm/forecast_terms"
      ]
    ],
    "questions": [
      {
        "prompt": "Where is A relative to the front at 14:00, and what type of front is it?",
        "points": 2,
        "answer": "Ahead of a cold front.",
        "rubric": "One point for each."
      },
      {
        "prompt": "What do radar and gauge data say at 14:20? Is surface rain confirmed at A?",
        "points": 3,
        "answer": "The band approached from the west and A recorded 0.0 mm. Surface rain at A is not confirmed.",
        "rubric": "One point for each observation and one for the conclusion."
      },
      {
        "prompt": "Write one observation and one forecast sentence for A.",
        "points": 3,
        "answer": "Through 14:20 the band approached from the west and A recorded 0.0 mm. A has a 60% chance of threshold precipitation from 15:00 to 18:00, with exact timing unknown.",
        "rubric": "Credit observation, probability with valid period and uncertainty."
      }
    ]
  }
];
