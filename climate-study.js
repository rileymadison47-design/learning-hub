'use strict';

const climateLessons = [];

function climate(theme, title, intro, labTitle, states, caption, sources, chapters, guided, questions) {
  const id = 'met-101-' + theme;
  climateLessons.push({
    id, theme, title, intro, heading: 'Read the evidence', opening: '', notes: [],
    labTitle, instructions: 'Switch scenarios and compare the observations.',
    states: states.map(([label, detail, values]) => ({ label, detail, values })),
    caption, sources, takeaway: ['Key takeaway', guided[0]],
    questions: questions.slice(0, 3).map(([prompt, answer, , rubric], index) =>
      ({ prompt, answer, rubric, points: [2, 3, 3][index] }))
  });
  addStudy(id, [guided[0], 'Identify the evidence that supports your conclusion.'],
    chapters, guided.slice(1), questions);
}

climate("normals",
"Weather and Climate Normals",
"Calculate anomalies against a matching climatological reference.",
"Explore: Weather and Climate Normals",
[
  [
    "1991–2020 normal",
    "January 8°C minus a 5°C normal gives +3°C.",
    [
      5,
      8
    ]
  ],
  [
    "1981–2010 normal",
    "The same 8°C minus a 4°C normal gives +4°C.",
    [
      4,
      8
    ]
  ],
  [
    "July comparison",
    "July 17°C minus a July normal of 19°C gives −2°C.",
    [
      19,
      17
    ]
  ]
],
"Illustrative temperatures. Match the baseline period, month and location.",
[
  [
    "NOAA / NWS · Weather and Climate Normals",
    "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals"
  ],
  [
    "NOAA / NWS · Weather and Climate Normals (2)",
    "https://www.ncei.noaa.gov/products/climate-atlas"
  ]
],
[
  [
    "From weather to climate",
    "An observation describes a place and time. A climate normal summarizes a variable over a defined reference period, often 30 years. It helps put a single observation in context."
  ],
  [
    "Match the calendar and station",
    "Compare January mean temperature with the same station's January mean temperature normal. Keep the baseline period with the number so comparisons are reproducible."
  ],
  [
    "Read the anomaly",
    "Anomaly = observation − normal. For 8°C against 5°C, the anomaly is +3°C. Against 4°C it is +4°C. The recorded temperature is unchanged."
  ],
  [
    "How unusual is it?",
    "A normal is a mean. To judge how often +3°C occurs, look at the distribution over many Januaries. To compare anomaly series, use a common baseline."
  ]
],
[
  "Calculate anomalies against a matching climatological reference.",
  "Compare two stations",
  "A reports 8°C against a 5°C normal. B reports 4°C against a 0°C normal. Which is warmer and which has the larger anomaly?",
  "A is warmer in absolute terms. B is farther above its own normal."
],
[
  [
    "January averaged 8°C and its normal is 5°C. What's the anomaly?",
    "+3°C",
    [
      "−3°C",
      "+13°C",
      "5°C"
    ],
    "Subtract the normal from the observation."
  ],
  [
    "The 8°C reading is unchanged and the normal goes from 5°C to 4°C. What changes?",
    "The anomaly goes from +3°C to +4°C",
    [
      "The reading rises to 9°C",
      "The anomaly drops by 1°C",
      "Nothing changes"
    ],
    "A lower baseline increases the anomaly."
  ],
  [
    "What matches a station's 17°C July mean?",
    "The same station's July mean temperature normal",
    [
      "The January rainfall normal",
      "Tomorrow's forecast high",
      "Another station's yearly mean"
    ],
    "Match station, month and variable."
  ],
  [
    "A observed 8°C with a 5°C normal. B observed 4°C with a 0°C normal. Which anomaly is larger?",
    "B's is larger",
    [
      "A's is larger",
      "Equal",
      "Neither can be calculated"
    ],
    "A is +3°C and B is +4°C."
  ],
  [
    "How do you compare how unusual +3°C is in two cities?",
    "Compare many years of temperatures for the same month",
    [
      "Use only the two normals",
      "Compare city population",
      "Compare tomorrow's forecast"
    ],
    "Rarity depends on the distribution."
  ],
  [
    "Two anomaly series use different baselines. What makes them comparable?",
    "Recalculate with a common reference period",
    [
      "Delete every negative anomaly",
      "Compare only their colours",
      "Add the station elevations"
    ],
    "A common baseline aligns the zero point."
  ],
  [
    "What is a January temperature normal of 5°C?",
    "A summary of January mean temperatures over the reference period",
    [
      "Every January day is 5°C",
      "The highest January measurement",
      "Tomorrow's forecast"
    ],
    "A normal describes a defined historical reference period."
  ],
  [
    "What can a January normal tell you about tomorrow?",
    "It provides seasonal context",
    [
      "It gives tomorrow's exact temperature",
      "It proves tomorrow will be warmer",
      "It determines rain duration"
    ],
    "A daily forecast needs current conditions."
  ]
]);

climate("climate-graph",
"Monthly Precipitation Graphs",
"Compare annual totals, seasonality and graph scales.",
"Explore: Monthly Precipitation Graphs",
[
  [
    "Winter maximum",
    "January is 95 mm and July 15 mm; annual total is 660 mm.",
    [
      95,
      85,
      75,
      50,
      35,
      20,
      15,
      20,
      35,
      55,
      80,
      95
    ]
  ],
  [
    "Summer maximum",
    "January is 15 mm and July 95 mm; annual total is 660 mm.",
    [
      15,
      20,
      35,
      55,
      80,
      95,
      95,
      85,
      75,
      50,
      35,
      20
    ]
  ],
  [
    "Even distribution",
    "55 mm each month, also 660 mm for the year.",
    [
      55,
      55,
      55,
      55,
      55,
      55,
      55,
      55,
      55,
      55,
      55,
      55
    ]
  ]
],
"Fictional monthly precipitation totals. All three patterns add to 660 mm.",
[
  [
    "NOAA / NWS · Monthly Precipitation Graphs",
    "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals"
  ]
],
[
  [
    "Read the axes and quantities",
    "Monthly precipitation is usually expressed as a depth, in mm. An overlaid temperature line uses °C and may have a separate axis. Read each variable on its own scale."
  ],
  [
    "Total and distribution",
    "Add the twelve monthly totals to get the annual amount. Different places can have the same annual amount but very different wet and dry months."
  ],
  [
    "What the bars hide",
    "A 60 mm month could contain one intense storm or many light events. Daily or hourly records are needed for event timing or intensity. A missing bar may indicate a data gap rather than zero."
  ],
  [
    "Compare like seasons",
    "Check the axis range before comparing bar heights. When comparing summer across hemispheres, align local seasons rather than calendar months."
  ]
],
[
  "Compare annual totals, seasonality and graph scales.",
  "Compare even and seasonal rain",
  "One place receives 55 mm monthly. Another also totals 660 mm but peaks in January. Which chart helps compare dry seasons?",
  "The monthly chart. The annual total does not show when precipitation falls."
],
[
  [
    "What is the annual total for 55 mm in every month?",
    "660 mm",
    [
      "55 mm",
      "605 mm",
      "1,200 mm"
    ],
    "Multiply 55 by 12."
  ],
  [
    "Two places receive 660 mm annually. What shows which has a drier season?",
    "Monthly or seasonal distribution",
    [
      "The annual total alone",
      "The axis colour",
      "One day's wind"
    ],
    "The total does not identify wet and dry months."
  ],
  [
    "A precipitation bar is 80 mm and a temperature line reads 20°C. How should you read them?",
    "Use each variable's own axis",
    [
      "Divide 80 by 20 to get the rain rate",
      "Use only the left axis regardless of label",
      "Read them as the same unit"
    ],
    "Temperature and precipitation measure different things."
  ],
  [
    "How do you find the wettest day in a 60 mm month?",
    "Check daily rainfall records",
    [
      "Divide 60 by the number of days and call that the max",
      "Read the monthly temperature line",
      "Use the next month's total"
    ],
    "Monthly totals hide the distribution of daily values."
  ],
  [
    "Only August is blank. What should you do?",
    "Check whether data are missing",
    [
      "Assume exactly zero rain",
      "Copy July",
      "Discard all months"
    ],
    "A blank can mean missing observations."
  ],
  [
    "Graphs top out at 100 and 200 mm. Equal bar heights mean what?",
    "Read both numerical scales",
    [
      "The values are necessarily equal",
      "Both are 200 mm",
      "The first is necessarily twice the second"
    ],
    "Different axis scales change the meaning of bar height."
  ],
  [
    "January has 95 mm and July 15 mm. How much wetter is January?",
    "80 mm",
    [
      "110 mm",
      "15 mm",
      "95 mm"
    ],
    "95 − 15 = 80 mm."
  ],
  [
    "How should you compare summer between opposite hemispheres?",
    "Compare their corresponding local seasons",
    [
      "Always use July for both",
      "Always use January for both",
      "Compare any two months"
    ],
    "Summer occurs at different times of year."
  ]
]);

climate("climate-trend",
"Year-to-Year Variability and Long-Term Trends",
"Distinguish annual variation, baseline changes and sustained trends.",
"Explore: Year-to-Year Variability and Long-Term Trends",
[
  [
    "All 12 years",
    "The first six years average −0.10°C and the last six +0.35°C.",
    [
      0,
      11
    ]
  ],
  [
    "Last three years",
    "The anomaly falls from +0.8°C to +0.2°C.",
    [
      9,
      11
    ]
  ],
  [
    "First six years",
    "Values fluctuate in this shorter window.",
    [
      0,
      5
    ]
  ]
],
"Illustrative annual anomalies. The selected window is highlighted.",
[
  [
    "NOAA / NWS · Year-to-Year Variability and Long-Term Trends",
    "https://www.ncei.noaa.gov/products/climate-atlas"
  ],
  [
    "NOAA / NWS · Year-to-Year Variability and Long-Term Trends (2)",
    "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals"
  ]
],
[
  [
    "Read a single year",
    "An anomaly is relative to a reference, while a difference between two years compares those years directly. A fall from +0.8°C to +0.2°C is a 0.6°C drop, yet the second year is still above the reference."
  ],
  [
    "Variability can sit on a trend",
    "Year-to-year values move up and down. Compare averages over longer periods to see changes behind that variation. A cool year does not by itself reverse a long-term pattern."
  ],
  [
    "State the time range",
    "The last three years can fall while the full series rises. Show the analysis window and avoid choosing endpoints just because they support a story."
  ],
  [
    "Check how the record was made",
    "A station relocation or method change can introduce a step. Check metadata and nearby stations. Changing to a baseline 0.4°C warmer shifts every anomaly down by 0.4°C without changing differences between points."
  ]
],
[
  "Distinguish annual variation, baseline changes and sustained trends.",
  "Compare parts of the series",
  "The first six-year mean is −0.10°C and the last six-year mean is +0.35°C. Compare the means and describe the last three years separately.",
  "The later mean is 0.45°C warmer. The last three years can still decline within the broader pattern."
],
[
  [
    "Anomalies change from +0.8°C to +0.2°C. What is true?",
    "The year is 0.6°C cooler than the preceding year and 0.2°C above baseline",
    [
      "It is 0.2°C below baseline",
      "It warmed by 1.0°C",
      "The baseline must have changed"
    ],
    "Separate the year-to-year difference from the anomaly."
  ],
  [
    "Early mean −0.10°C, late mean +0.35°C. Difference?",
    "+0.45°C",
    [
      "+0.25°C",
      "−0.45°C",
      "−0.10°C"
    ],
    "0.35 − (−0.10) = 0.45°C."
  ],
  [
    "What does one cooler year within warmer years mean?",
    "Check a longer interval to distinguish variation and trend",
    [
      "All warming has stopped",
      "That year must be a sensor error",
      "There can be no climate trend"
    ],
    "A single year does not establish a long-term change."
  ],
  [
    "Values jump when a station moves. What should you verify?",
    "Relocation history and nearby records for the same period",
    [
      "Only the new station name",
      "Only the latest high",
      "Only the map colours"
    ],
    "A simultaneous station change can affect comparability."
  ],
  [
    "Which description supports a reproducible trend comparison?",
    "Use a common baseline, decades of data and a stated time range",
    [
      "Give two convenient years only",
      "Hide the baseline",
      "Use different units by decade"
    ],
    "State the data and period used."
  ],
  [
    "What is a 0°C anomaly?",
    "The observed average equals the reference",
    [
      "The air is at freezing",
      "No thermometer reading exists",
      "The trend is zero"
    ],
    "Zero anomaly is equality with the baseline."
  ],
  [
    "Raise the baseline by 0.4°C. What happens?",
    "All anomalies fall by 0.4°C; differences between years stay the same",
    [
      "Every year warms by 0.4°C",
      "The differences all double",
      "Only the last year changes"
    ],
    "A constant shift changes the reference, not the slope."
  ],
  [
    "How can you report a three-year decline and a longer rise together?",
    "State the comparison period for each",
    [
      "Choose only the shorter trend",
      "Say they cannot coexist",
      "Remove the last three years"
    ],
    "Both can be true at different timescales."
  ]
]);

climate("enso",
"El Niño and Seasonal Outlooks",
"Connect tropical Pacific changes with probabilistic seasonal outlooks.",
"Explore: El Niño and Seasonal Outlooks",
[
  [
    "Historical reference",
    "The three categories each account for roughly one third.",
    [
      33,
      34,
      33
    ]
  ],
  [
    "Above-normal favoured",
    "Below 20%, near 30%, above 50%.",
    [
      20,
      30,
      50
    ]
  ],
  [
    "Below-normal favoured",
    "Below 45%, near 35%, above 20%.",
    [
      45,
      35,
      20
    ]
  ]
],
"Illustrative probabilities for the seasonal mean, not a daily forecast.",
[
  [
    "Reference · El Niño and Seasonal Outlooks",
    "https://www.climate.gov/news-features/understanding-climate/el-nino-and-la-nina-frequently-asked-questions"
  ]
],
[
  [
    "A coupled ocean and atmosphere",
    "El Niño is the warm phase of ENSO. One ocean clue is sustained above-average sea-surface temperature in the central or eastern equatorial Pacific. Winds and convection can change along with the ocean."
  ],
  [
    "Influence at a distance",
    "Tropical convection can shift, altering large-scale upper-level circulation and the odds of seasonal conditions elsewhere. Effects differ by region and season."
  ],
  [
    "Read all three categories",
    "Outlooks may group seasonal results into below-, near- and above-normal categories. A 50% above-normal forecast leaves 50% for the other two categories combined."
  ],
  [
    "Keep the target clear",
    "Include the region, valid season, variable and probability category. A seasonal mean says little about one weekend, so use a short-range forecast for a particular event."
  ]
],
[
  "Connect tropical Pacific changes with probabilistic seasonal outlooks.",
  "Read the full distribution",
  "Below 45%, near 35%, above 20%. What is the most likely individual category, and what is the combined chance of the other two?",
  "Below is the most likely individual category, but the remaining categories total 55%."
],
[
  [
    "Which ocean signal supports El Niño?",
    "Persistently positive sea-surface temperature anomalies in the central or eastern equatorial Pacific",
    [
      "One warm day in the North Atlantic",
      "Persistently cold anomalies in the eastern equatorial Pacific",
      "A local frost report"
    ],
    "El Niño involves sustained tropical Pacific warming."
  ],
  [
    "How can tropical Pacific changes influence distant regions?",
    "Convection shifts and alters large-scale upper-level flow",
    [
      "Each local thermometer changes directly",
      "All regions warm by the same amount",
      "Only tides can carry the signal"
    ],
    "Circulation can transmit effects far from the ocean anomaly."
  ],
  [
    "Below 20%, near 30%, above 50%. Chance of not above?",
    "50%",
    [
      "20%",
      "30%",
      "100%"
    ],
    "Add below and near."
  ],
  [
    "What does 50% above normal mean?",
    "A 50% chance the seasonal mean falls in the upper category",
    [
      "Half of the days will be warm",
      "The season is guaranteed warmer",
      "Temperature rises by 50%"
    ],
    "The probability applies to the category for the full season."
  ],
  [
    "Below 45%, near 35%, above 20%. Which statement is accurate?",
    "Below leads individually, but the other categories total 55%",
    [
      "Below is certain",
      "Above is impossible",
      "Below outweighs the other two combined"
    ],
    "The largest category need not hold most probability."
  ],
  [
    "A region was colder than expected during El Niño. How can that happen?",
    "Seasonal outlooks are probabilistic and other outcomes remain possible",
    [
      "El Niño guarantees warming everywhere",
      "The observation must be wrong",
      "Seasonal outlooks predict each day exactly"
    ],
    "ENSO influences the odds, with regional variation."
  ],
  [
    "What forecast helps with rain at a weekend outdoor event?",
    "A short-range hourly forecast for the event location",
    [
      "Only a seasonal outlook",
      "A tropical annual temperature chart",
      "Only last year's rain total"
    ],
    "Use a forecast that matches the event's time and place."
  ],
  [
    "What belongs in a quoted seasonal outlook?",
    "Region, valid season, variable and probability category",
    [
      "Only the colour of the map",
      "Only the issue date",
      "Only the word El Niño"
    ],
    "Those details define the forecast event."
  ]
]);
