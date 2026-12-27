'use strict';

const stormLessons = [
  {
    "id": "met-101-heating",
    "title": "Surface Heating and Cooling",
    "theme": "heating",
    "intro": "Track the energy a surface gains and loses during the day.",
    "heading": "Why can the afternoon be warmer than noon?",
    "opening": "",
    "notes": [],
    "labTitle": "An example daily energy budget",
    "instructions": "Compare incoming and outgoing energy at each time.",
    "states": [
      {
        "label": "Noon",
        "detail": "Input 8, output 5. The budget is +3.",
        "values": [
          8,
          5
        ]
      },
      {
        "label": "Afternoon",
        "detail": "Input 6, output 5. The budget is still positive at +1.",
        "values": [
          6,
          5
        ]
      },
      {
        "label": "Night",
        "detail": "Input 0, output 4. A net loss of 4 cools the surface.",
        "values": [
          0,
          4
        ]
      }
    ],
    "caption": "These are illustrative values. Incoming energy is absorbed sunlight; outgoing energy represents the other net exchanges.",
    "takeaway": [
      "Peak sunlight and peak temperature can differ",
      "The surface can continue warming after incoming sunlight begins to decline."
    ],
    "sources": [
      [
        "NOAA · Atmospheric Energy",
        "https://www.noaa.gov/jetstream/atmosphere/energy"
      ]
    ],
    "questions": [
      {
        "prompt": "Give the noon budget and say what happens to the surface.",
        "points": 2,
        "answer": "The budget is +3 and the surface warms.",
        "rubric": "1 point each for +3 and warming."
      },
      {
        "prompt": "How can the surface still warm when afternoon sunlight is weaker?",
        "points": 3,
        "answer": "Input 6 exceeds output 5, so the net gain is +1.",
        "rubric": "1 point for comparing the numbers, 1 for +1 and 1 for linking a net gain to warming."
      },
      {
        "prompt": "How can a clear, calm night produce an inversion?",
        "points": 3,
        "answer": "There is no incoming sunlight. The ground loses infrared energy and can cool the air close to it below the temperature aloft.",
        "rubric": "1 point each for no sunlight, radiative cooling and colder surface air."
      }
    ]
  },
  {
    "id": "met-101-stability",
    "title": "Air Parcels and Stability",
    "theme": "stability",
    "intro": "Predict the response of a 15°C parcel in three different environments.",
    "heading": "Why can a cooling parcel keep rising?",
    "opening": "",
    "notes": [],
    "labTitle": "Compare parcel and surroundings",
    "instructions": "Compare temperatures at the same height and pressure.",
    "states": [
      {
        "label": "Environment · 18°C",
        "detail": "The parcel is 3°C colder and tends to sink.",
        "values": [
          15,
          18,
          "↓"
        ]
      },
      {
        "label": "Environment · 15°C",
        "detail": "There is no temperature difference and no temperature-driven buoyancy in this model.",
        "values": [
          15,
          15,
          "–"
        ]
      },
      {
        "label": "Environment · 12°C",
        "detail": "The parcel is 3°C warmer and tends to rise.",
        "values": [
          15,
          12,
          "↑"
        ]
      }
    ],
    "caption": "This model isolates the temperature effect. Moisture, particles and mixing can matter in real air.",
    "takeaway": [
      "Starting temperature does not determine buoyancy",
      "Compare the parcel with nearby air at its new height."
    ],
    "sources": [
      [
        "NOAA · Parcel Theory",
        "https://www.noaa.gov/jetstream/upperair/parcel-theory"
      ]
    ],
    "questions": [
      {
        "prompt": "Compare a 15°C parcel with 18°C surroundings.",
        "points": 2,
        "answer": "The surrounding air is warmer and the parcel tends to sink.",
        "rubric": "1 point for each."
      },
      {
        "prompt": "Why can a parcel that cooled from 20°C to 15°C keep rising in 12°C surroundings?",
        "points": 3,
        "answer": "At its current height it is 3°C warmer and is generally less dense.",
        "rubric": "1 point each for same-height comparison, the temperature difference and the density or buoyancy link."
      },
      {
        "prompt": "What does the model predict when both are 15°C? Name a factor the model leaves out.",
        "points": 3,
        "answer": "Temperature-driven buoyancy is zero; water vapor or suspended droplets can matter in real air.",
        "rubric": "1 point each for equal temperature, zero buoyancy and another factor."
      }
    ]
  },
  {
    "id": "met-101-lift",
    "title": "What Lifts Air?",
    "theme": "lift",
    "intro": "Compare surface heating, terrain and a moving cold front.",
    "heading": "What starts air moving upward?",
    "opening": "",
    "notes": [],
    "labTitle": "Three ways to lift a parcel",
    "instructions": "Identify what starts lift in each scene and what could prevent cloud formation.",
    "states": [
      {
        "label": "Sun-warmed ground",
        "detail": "Air warmer than its surroundings can begin to rise through buoyancy.",
        "values": [
          0
        ]
      },
      {
        "label": "Wind meets a mountain",
        "detail": "The incoming wind follows the windward slope upward.",
        "values": [
          1
        ]
      },
      {
        "label": "Cold front",
        "detail": "Denser cold air wedges under warmer air and lifts it.",
        "values": [
          2
        ]
      }
    ],
    "caption": "The diagram shows simplified examples. The depth of lift and moisture determine how far cooling proceeds.",
    "takeaway": [
      "Follow the air across the ridge",
      "Moist air may cool to saturation on the windward side. Descending air can warm and become less humid on the lee side."
    ],
    "sources": [
      [
        "NOAA · Ingredients for Thunderstorms",
        "https://www.noaa.gov/jetstream/thunderstorms/ingredients-for-thunderstorm"
      ],
      [
        "NOAA · How Clouds Form",
        "https://www.noaa.gov/jetstream/clouds/how-clouds-form"
      ]
    ],
    "questions": [
      {
        "prompt": "Why can air rise over sun-warmed ground?",
        "points": 2,
        "answer": "It becomes warmer and less dense than the air around it.",
        "rubric": "1 point for the temperature comparison and 1 for the density or buoyancy link."
      },
      {
        "prompt": "What lifts air at a mountain and at a cold front? Why does it cool in both cases?",
        "points": 3,
        "answer": "A slope redirects the wind upward. Cold air undercuts warmer air at the front. In both cases, lower pressure lets rising air expand and cool.",
        "rubric": "1 point each for terrain, frontal lift and expansion cooling."
      },
      {
        "prompt": "Why can lifting air fail to produce a cloud?",
        "points": 3,
        "answer": "Dry air or insufficient lift may keep the parcel from cooling to saturation.",
        "rubric": "1 point each for dryness, limited cooling and the link to saturation."
      }
    ]
  },
  {
    "id": "met-101-thunderstorms",
    "title": "The Thunderstorm Life Cycle",
    "theme": "thunderstorms",
    "intro": "Track updrafts, downdrafts and rain through a simplified single-cell storm.",
    "heading": "What does falling rain reveal about a storm's stage?",
    "opening": "",
    "notes": [],
    "labTitle": "Follow one thunderstorm cell",
    "instructions": "Compare the air motions and rain in the three stages.",
    "states": [
      {
        "label": "Developing stage",
        "detail": "Warm, moist air rises. The updraft dominates and the cloud grows.",
        "values": [
          0
        ]
      },
      {
        "label": "Mature stage",
        "detail": "Updrafts and downdrafts coexist, and rain can reach the ground.",
        "values": [
          1
        ]
      },
      {
        "label": "Dissipating stage",
        "detail": "Downdrafts dominate and warm, moist inflow and cloud growth weaken.",
        "values": [
          2
        ]
      }
    ],
    "caption": "This represents a single cell. Actual storm structure and stage duration vary.",
    "takeaway": [
      "Rain can continue after growth stops",
      "Look for continued warm, moist inflow and vertical growth before calling a rainy cell developing."
    ],
    "sources": [
      [
        "NOAA · Ingredients for Thunderstorms",
        "https://www.noaa.gov/jetstream/thunderstorms/ingredients-for-thunderstorm"
      ],
      [
        "NOAA · Life Cycle of a Thunderstorm",
        "https://www.noaa.gov/jetstream/thunderstorms/life-cycle-of-thunderstorm"
      ]
    ],
    "questions": [
      {
        "prompt": "Which air currents dominate the developing and mature stages?",
        "points": 2,
        "answer": "An updraft dominates development. Both an updraft and a downdraft are present at maturity.",
        "rubric": "1 point for each stage."
      },
      {
        "prompt": "Name three typical ingredients for a thunderstorm.",
        "points": 3,
        "answer": "Moisture, instability and a lifting trigger.",
        "rubric": "1 point each."
      },
      {
        "prompt": "How can a downdraft weaken a storm cell?",
        "points": 3,
        "answer": "Outflow from the downdraft can cut off warm, moist surface inflow. The updraft weakens and growth stops.",
        "rubric": "1 point each for the downdraft, cut-off inflow and weakening updraft."
      }
    ]
  }
];
