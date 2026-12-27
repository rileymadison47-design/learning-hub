'use strict';

const forecastPracticeLessons = [];
const forecastReviewLessons = [];
const radarReference = ['미국 기상청 · 레이더 강수 추정의 한계', 'https://www.weather.gov/mrx/radarrainfallestimates'];
const verificationReference = ['ECMWF · 예보 평가', 'https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation'];
const probabilityReference = ['ECMWF · 확률 예보 검증', 'https://confluence.ecmwf.int/pages/viewpage.action?pageId=255090983'];

function addPracticeLesson(group, theme, title, intro, labTitle, states, caption, sources, chapters, guided, questions, translate = false) {
  const id = 'met-101-' + theme;
  const english = translate || group === forecastPracticeLessons || group === forecastReviewLessons;
  group.push({
    id, theme, title, intro, heading: english ? 'Read the evidence' : '예보 자료 읽기', opening: '', notes: [],
    labTitle, instructions: english ? 'Switch scenarios and compare the data.' : '상황을 바꾸고 어떤 값이 달라졌는지 확인하세요.',
    states: states.map(([label, detail, ...rows]) => ({ label, detail, values: rows })),
    caption, sources, takeaway: [english ? 'Key takeaway' : '판단할 때 챙길 것', guided[0]],
    questions: questions.slice(0, 3).map(([prompt, answer, , rubric], index) =>
      ({ prompt, answer, rubric, points: [2, 3, 3][index] }))
  });
  addStudy(id, [guided[0], english ? 'Identify evidence that could change the conclusion.' : '판단을 바꿀 수 있는 추가 자료를 고른다.'],
    chapters, [english ? 'Worked example' : '직접 판단하기', ...guided.slice(1)], questions);
}

addPracticeLesson(forecastPracticeLessons,
"forecast-clock",
"The Three Forecast Times",
"Distinguish initialization, publication and valid time.",
"Explore: The Three Forecast Times",
[
  [
    "06:00 run",
    "Initialization 06:00, publication 07:00, valid time 18:00.",
    [
      "Initialization",
      "06:00"
    ],
    [
      "Publication",
      "07:00"
    ],
    [
      "Valid time",
      "18:00"
    ]
  ],
  [
    "12:00 run",
    "Initialization 12:00, publication 13:00, valid time 18:00.",
    [
      "Initialization",
      "12:00"
    ],
    [
      "Publication",
      "13:00"
    ],
    [
      "Valid time",
      "18:00"
    ]
  ],
  [
    "18:00 observation",
    "Use the 18:00 observation at the forecast location for an instantaneous variable.",
    [
      "Initialization",
      "12:00"
    ],
    [
      "Valid time",
      "18:00"
    ],
    [
      "Observation",
      "18:00"
    ]
  ]
],
"Illustrative timeline. All timestamps use the same local clock.",
[
  [
    "ECMWF · Forecast verification",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "Three timestamps",
    "Initialization is the model's starting time. Publication is when its output becomes available. Valid time is when the prediction applies. A bulletin posted at 07:00 can describe conditions at 18:00."
  ],
  [
    "Calculate lead time",
    "Subtract initialization from valid time. A 06:00 run valid at 18:00 has a 12-hour lead. A 12:00 run for the same target has a six-hour lead. If the forecast crosses midnight, keep the dates attached."
  ],
  [
    "Instantaneous values versus accumulation",
    "A temperature valid at 18:00 is a snapshot. A six-hour rainfall total ending at 18:00 covers 12:00–18:00. A rate in mm/h is different from a total in mm."
  ],
  [
    "Make the comparison fair",
    "Match the location, variable, units and valid time before comparing runs or observations. Convert UTC and local time to a common zone and check the date."
  ]
],
[
  "Distinguish initialization, publication and valid time.",
  "A run initialized yesterday at 21:00 is posted at 22:00 and valid today at 03:00. What is its lead and verification time?",
  "Six hours. Verify against today's 03:00 observation, or match the whole interval if it is an accumulation."
],
[
  [
    "A run starts at 06:00, is posted at 07:00 and is valid at 18:00. Lead time?",
    "12 hours",
    [
      "11 hours",
      "7 hours",
      "18 hours"
    ],
    "Subtract initialization, not publication, from valid time."
  ],
  [
    "A run starts at 22:00 and is valid the next day at 04:00. Lead time?",
    "6 hours",
    [
      "18 hours",
      "2 hours",
      "26 hours"
    ],
    "Count two hours before midnight and four afterward."
  ],
  [
    "What verifies a temperature forecast valid at 18:00?",
    "The 18:00 temperature at the same location",
    [
      "The 06:00 temperature",
      "A six-hour rainfall total",
      "The day's warmest temperature"
    ],
    "Match variable, place and valid time."
  ],
  [
    "What verifies a six-hour rainfall total ending at 18:00?",
    "The 12:00–18:00 gauge total",
    [
      "The 18:00 rate alone",
      "The 06:00–12:00 total",
      "The full-day total"
    ],
    "Match the start and end of the accumulation."
  ],
  [
    "Which run has the shorter lead for the same 18:00 target?",
    "The run initialized at 12:00",
    [
      "The run initialized at 06:00",
      "Both have equal lead",
      "Publication time is required"
    ],
    "The 12:00 run starts closer to the target."
  ],
  [
    "What should match when comparing two runs?",
    "Variable, location and valid time",
    [
      "Only the plot colour",
      "Only the publication minute",
      "Only the forecast lead"
    ],
    "The forecasts must refer to the same target."
  ],
  [
    "One time is UTC and another local. What first?",
    "Convert both to the same time zone and date",
    [
      "Drop the dates",
      "Treat the printed hours as equivalent",
      "Average the two hours"
    ],
    "Time-zone conversion can change the date."
  ],
  [
    "How do 6 mm accumulated by 18:00 and 6 mm/h at 18:00 differ?",
    "Their units and time windows differ",
    [
      "They always describe the same rainfall",
      "Both are daily totals",
      "Both are instantaneous temperatures"
    ],
    "A rate needs a duration to estimate an amount."
  ]
]);

addPracticeLesson(forecastPracticeLessons,
"rain-arrival",
"Estimating Rain Arrival from Radar",
"Track the same feature and update its arrival estimate.",
"Explore: Estimating Rain Arrival from Radar",
[
  [
    "14:00 estimate",
    "The band approached from 48 to 36 km in 15 minutes. At that rate, estimated arrival is 14:45.",
    [
      "13:45 distance",
      "48 km"
    ],
    [
      "14:00 distance",
      "36 km"
    ],
    [
      "Estimated arrival",
      "14:45"
    ]
  ],
  [
    "14:15 update",
    "It closed only 6 km in 15 minutes. The new estimate is 15:30.",
    [
      "14:00 distance",
      "36 km"
    ],
    [
      "14:15 distance",
      "30 km"
    ],
    [
      "Estimated arrival",
      "15:30"
    ]
  ],
  [
    "Track shifts northeast",
    "Check whether the new track still crosses town before giving an arrival time.",
    [
      "Recent speed",
      "24 km/h"
    ],
    [
      "Direction",
      "Turning northeast"
    ],
    [
      "Track through town",
      "Recheck path"
    ]
  ]
],
"Illustrative distances from the same leading edge. The projected time assumes a steady approach.",
[
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/mrx/radarrainfallestimates"
  ]
],
[
  [
    "Pick a feature to track",
    "Choose the leading edge if the question is when rain may begin. Measure that same edge in each frame. Mixing a centre with an edge distorts the speed."
  ],
  [
    "Convert distance to time",
    "A band 48 km away at 13:45 and 36 km away at 14:00 closes 12 km in 15 minutes, or 48 km/h. At that speed 36 km takes another 45 minutes."
  ],
  [
    "Motion versus development",
    "A rain band can change shape or strengthen on one side. A new shower closer to town can arrive before the original band. If the band turns, check whether the new path still intersects town."
  ],
  [
    "Update with uncertainties",
    "Report the estimated arrival and the motion assumption. Check the next radar frame and surface gauges. A radar echo may be aloft while a gauge below it stays dry."
  ]
],
[
  "Track the same feature and update its arrival estimate.",
  "The edge was 36 km away at 14:00 and 30 km away at 14:15. Estimate arrival if speed and direction persist.",
  "6 km in 0.25 h gives 24 km/h. Another 30 km takes 75 minutes, putting arrival near 15:30."
],
[
  [
    "A band closes 12 km in 15 minutes. Approach speed?",
    "48 km/h",
    [
      "12 km/h",
      "24 km/h",
      "60 km/h"
    ],
    "Fifteen minutes is a quarter hour."
  ],
  [
    "How long does 36 km take at 48 km/h?",
    "45 minutes",
    [
      "36 minutes",
      "48 minutes",
      "90 minutes"
    ],
    "36 ÷ 48 hours is three quarters of an hour."
  ],
  [
    "You want leading-edge arrival but measured the centre in the first frame. What next?",
    "Read the leading edge in both frames",
    [
      "Keep the centre and edge measurements",
      "Use only the second distance as the speed",
      "Subtract the frame time from the distance"
    ],
    "Track the same physical feature."
  ],
  [
    "A new shower develops just west of town. What could change?",
    "The new shower could arrive first",
    [
      "The original band must double its speed",
      "All radar echoes disappear",
      "Rain must stop in town"
    ],
    "New development is distinct from movement."
  ],
  [
    "The band turns northeast. What should you check first?",
    "Whether the new path intersects town",
    [
      "Only its previous speed",
      "Yesterday's gauge reading",
      "The colour of the legend"
    ],
    "An arrival calculation assumes a path toward the target."
  ],
  [
    "Radar shows rain while the western gauge reads zero. What next?",
    "Check time, location and radar beam height",
    [
      "Treat radar as a surface gauge",
      "Replace the gauge value with the radar value",
      "Assume rain has already reached town"
    ],
    "The instruments may sample different places, times or heights."
  ],
  [
    "At 14:15 the band is 30 km away and closing at 24 km/h. Estimated arrival?",
    "Around 15:30",
    [
      "Around 14:45",
      "Around 15:00",
      "Around 16:30"
    ],
    "The remaining travel time is 75 minutes."
  ],
  [
    "Which briefing best uses the calculation?",
    "Around 15:30 if recent motion holds; recheck the next radar frame",
    [
      "Rain is guaranteed at 15:30",
      "The band cannot change speed",
      "A dry gauge guarantees a dry afternoon"
    ],
    "State the assumption and update plan."
  ]
]);

addPracticeLesson(forecastPracticeLessons,
"point-area",
"Point Observations and Area Forecasts",
"Compare station, radar and grid values at matching scales.",
"Explore: Point Observations and Area Forecasts",
[
  [
    "Grid forecast",
    "The model gives 6 mm; the airport and foothill gauges report 0 and 12 mm.",
    [
      "Model grid cell",
      "6 mm"
    ],
    [
      "Airport gauge",
      "0 mm"
    ],
    [
      "Foothill gauge",
      "12 mm"
    ]
  ],
  [
    "Radar coverage",
    "The airport is outside the band. The foothill is inside it from 16:00 to 18:00.",
    [
      "Over the airport",
      "Outside the band"
    ],
    [
      "Over the foothill",
      "Inside the band"
    ],
    [
      "Observation window",
      "16:00–18:00"
    ]
  ],
  [
    "Choose a verification scale",
    "Use the airport gauge for the point forecast. A grid-scale check needs broader observations.",
    [
      "Airport point",
      "0 mm"
    ],
    [
      "Two nearby points",
      "0 / 12 mm"
    ],
    [
      "Verify grid average",
      "Area data needed"
    ]
  ]
],
"Example totals for the same accumulation period. A point gauge and a grid cell represent different scales.",
[
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/mrx/radarrainfallestimates"
  ],
  [
    "ECMWF · Forecast verification",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "One point versus a grid cell",
    "A gauge samples one location. A model value applies at its grid scale and can smooth small features. A grid value of 6 mm can coexist with a dry airport and a wet foothill."
  ],
  [
    "Explain the spatial contrast",
    "Check the band position and terrain at the same time. A moist wind forced upslope can favour precipitation on the windward side while a nearby point remains outside the band."
  ],
  [
    "Calculate only what the samples support",
    "The simple mean of two gauges at 0 and 12 mm is 6 mm, but it need not represent the area. If 25% of the area has 12 mm and the rest has none, the area-weighted mean is 3 mm."
  ],
  [
    "Verify the target you forecast",
    "Use an airport gauge to check the airport forecast for the same accumulation period. Assess a grid-scale forecast with broader spatial observations. A shower smaller than the grid may have blurred intensity and position."
  ]
],
[
  "Compare station, radar and grid values at matching scales.",
  "The airport gets 0 mm, the foothill 12 mm and the model grid says 6 mm. Has the area forecast been verified?",
  "The two gauges average 6 mm, but they may not represent the whole area. Check wider coverage."
],
[
  [
    "What is 6 mm calculated from 0 and 12 mm at two gauges?",
    "The simple mean of two points",
    [
      "The verified grid-area mean",
      "The airport total",
      "The rainfall rate"
    ],
    "The stations have no stated area weights."
  ],
  [
    "Model grid 6 mm, airport gauge 0 mm. What could explain both?",
    "The airport was in a dry part of the grid cell",
    [
      "The whole grid received zero",
      "The gauge must be wrong",
      "The airport got 6 mm exactly"
    ],
    "Precipitation can vary inside a cell."
  ],
  [
    "Which data best explain the airport–foothill contrast?",
    "Band position and terrain at the same time",
    [
      "A monthly mean alone",
      "Only the map colour",
      "Last week's wind"
    ],
    "Compare where the band lies relative to both locations and the terrain."
  ],
  [
    "Which process can favour rain on a windward slope?",
    "Moist air forced upslope",
    [
      "Air warming as it descends",
      "A pressure sensor changing units",
      "A model publishing later"
    ],
    "Upslope flow can cool moist air toward saturation."
  ],
  [
    "Half a region gets 4 mm and half 12 mm. Area mean?",
    "8 mm",
    [
      "6 mm",
      "12 mm",
      "16 mm"
    ],
    "Equal areas get equal weights."
  ],
  [
    "A quarter receives 12 mm and the rest zero. Area mean?",
    "3 mm",
    [
      "6 mm",
      "9 mm",
      "12 mm"
    ],
    "Multiply 12 by the area fraction 0.25."
  ],
  [
    "What verifies the airport's 16:00–18:00 forecast?",
    "Airport gauge total for 16:00–18:00",
    [
      "Foothill total at another time",
      "A daily regional total",
      "An instantaneous radar image alone"
    ],
    "Match the point and accumulation interval."
  ],
  [
    "How might a 10 km model depict a 1 km shower?",
    "Its location and peak intensity may be smoothed",
    [
      "It resolves the shower exactly",
      "The shower must cover the whole region",
      "It cannot calculate any rain"
    ],
    "Features much smaller than the grid are hard to represent."
  ]
]);

addPracticeLesson(forecastPracticeLessons,
"forecast-brief",
"Case Study: An Outdoor Event Forecast",
"Write a timely forecast update using radar and local observations.",
"Explore: Case Study: An Outdoor Event Forecast",
[
  [
    "12:00 draft",
    "The event is 16:00–17:00; the broader 15:00–18:00 rain chance is 60%.",
    [
      "Event",
      "16:00–17:00"
    ],
    [
      "15:00–18:00 probability",
      "60%"
    ],
    [
      "Next check",
      "14:00 radar"
    ]
  ],
  [
    "14:00 update",
    "Radar shows an approaching western band. The gauge reads 0 mm; arrival is conditional.",
    [
      "Radar",
      "Band approaches from west"
    ],
    [
      "Conditional arrival",
      "15:45–16:30"
    ],
    [
      "Venue gauge",
      "0 mm"
    ]
  ],
  [
    "15:00 reassessment",
    "The band is turning north. Check whether it still crosses the venue.",
    [
      "Band motion",
      "Turning north"
    ],
    [
      "Venue gauge",
      "0 mm"
    ],
    [
      "Update needed",
      "Track through venue"
    ]
  ],
  [
    "15:00 surface map",
    "The diagram shows the surface cold front and the separate radar rainband.",
    [
      "Surface map",
      "15:00"
    ]
  ]
],
"Fictional event and radar map. Arrival estimates depend on the track.",
[
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/mrx/radarrainfallestimates"
  ],
  [
    "ECMWF · Forecast verification",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "Start with the event window",
    "The event runs 16:00–17:00. A 15:00–18:00 rain probability gives broader context. Work back from the event and allow time for any preparations."
  ],
  [
    "Give each source a job",
    "Radar locates the band and shows its recent motion. A gauge reports water at one point so far. At 14:00 an approaching echo and a zero gauge total can both be true."
  ],
  [
    "Reassess the route",
    "A preliminary arrival window of 15:45–16:30 assumes continued approach. A turn to the north changes which locations lie in the path. Check the latest surface map, radar and upstream observations."
  ],
  [
    "Write three short sentences",
    "State what is observed, what may happen if the pattern persists, and when to update. Keep the probability, arrival window and gauge total distinct."
  ]
],
[
  "Write a timely forecast update using radar and local observations.",
  "The gauge is dry at 14:00; at 15:00 radar shows the band turning north. How do you update?",
  "Report both observations. Reassess the earlier arrival window and check whether the track intersects the venue on the next radar frame."
],
[
  [
    "What does a 60% chance from 15:00 to 18:00 describe?",
    "The chance of the defined precipitation at that location during the window",
    [
      "60% of the hours will be wet",
      "The venue gets 60 mm",
      "Rain is certain at 16:00"
    ],
    "The probability applies to an event, location and period."
  ],
  [
    "What does a 0 mm gauge total at 14:00 establish?",
    "The site recorded no accumulation during the observation interval",
    [
      "It cannot rain later",
      "Radar is necessarily wrong",
      "Every nearby site is dry"
    ],
    "The gauge measures one location and time window."
  ],
  [
    "The band turns north at 15:00. What should change?",
    "Reassess whether it crosses the venue and revise arrival timing",
    [
      "Keep the old arrival as certain",
      "Move the gauge reading to the north",
      "Increase the chance to 100% automatically"
    ],
    "A changed path can shift or remove arrival."
  ],
  [
    "Which is an observation?",
    "At 14:00 radar showed the band west of the venue",
    [
      "It will reach the venue at 16:00",
      "The event will stay dry",
      "Rain will end before 17:00"
    ],
    "Radar position at a stated time is observed."
  ],
  [
    "Which is a conditional forecast?",
    "If the motion holds, arrival is possible from 15:45 to 16:30",
    [
      "The 14:00 gauge read 0 mm",
      "The event starts at 16:00",
      "The current map shows a cold front"
    ],
    "The arrival statement depends on an assumption."
  ],
  [
    "Moving equipment takes 20 minutes. When should the next check be?",
    "While enough time remains to decide and prepare",
    [
      "Only after rain starts",
      "At the end of the event",
      "Exactly 20 minutes after rain ends"
    ],
    "Plan the update around the decision deadline."
  ],
  [
    "Why combine radar and the venue gauge?",
    "Radar covers a larger area while the gauge measures one surface location",
    [
      "They always measure the same volume",
      "Radar replaces all gauges",
      "The gauge alone tracks the whole band"
    ],
    "The tools provide complementary evidence."
  ],
  [
    "How should you adapt this briefing to another venue?",
    "Recheck the path and local observations for that site",
    [
      "Copy the arrival time unchanged",
      "Ignore where the event is",
      "Use the first site's gauge as proof"
    ],
    "A shifted path affects sites differently."
  ]
]);

addPracticeLesson(forecastReviewLessons,
"forecast-errors",
"Forecast Error and Bias",
"Calculate signed error, mean error and mean absolute error.",
"Explore: Forecast Error and Bias",
[
  [
    "Day 1",
    "Forecast 18°C and observed 16°C yield +2°C.",
    [
      "Forecast",
      "18°C"
    ],
    [
      "Observed",
      "16°C"
    ],
    [
      "Error",
      "+2°C"
    ]
  ],
  [
    "Day 2",
    "Forecast 14°C and observed 16°C yield −2°C.",
    [
      "Forecast",
      "14°C"
    ],
    [
      "Observed",
      "16°C"
    ],
    [
      "Error",
      "−2°C"
    ]
  ],
  [
    "Two-day summary",
    "Mean error is 0°C and mean absolute error is 2°C.",
    [
      "Mean error",
      "0°C"
    ],
    [
      "Mean absolute error",
      "2°C"
    ],
    [
      "Verification sample",
      "2 days"
    ]
  ]
],
"Forecast minus observation defines signed error in this example.",
[
  [
    "ECMWF · Forecast verification",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "Agree on a sign convention",
    "Here error = forecast minus observation. Positive means too high; negative means too low. A forecast of 17°C against 19°C has an error of −2°C."
  ],
  [
    "Mean error describes direction",
    "Add signed errors and divide by the number of matched cases. Positive and negative errors can cancel. Mean error near zero does not mean the model is usually close."
  ],
  [
    "Mean absolute error describes size",
    "Take each error's magnitude before averaging. Errors of +2 and −2°C give mean error zero but mean absolute error 2°C."
  ],
  [
    "Compare matched cases",
    "Use the same dates, locations, lead times and variables for both forecast systems. Check whether a bias persists in a larger sample or changes by season and lead time."
  ]
],
[
  "Calculate signed error, mean error and mean absolute error.",
  "Errors are +3, −1 and +1°C. Calculate mean error and MAE.",
  "Mean error = +1°C. MAE = 5/3°C, about 1.67°C."
],
[
  [
    "Forecast 17°C, observed 19°C. Signed error?",
    "−2°C",
    [
      "+2°C",
      "0°C",
      "36°C"
    ],
    "Subtract observation from forecast."
  ],
  [
    "What is the absolute error for −2°C?",
    "2°C",
    [
      "−2°C",
      "0°C",
      "4°C"
    ],
    "Absolute error is the magnitude."
  ],
  [
    "Why do +2 and −2°C average to zero?",
    "Their signs cancel",
    [
      "Both forecasts were exact",
      "One case must be discarded",
      "The units disappear"
    ],
    "A signed mean can hide large errors in both directions."
  ],
  [
    "What is the mean absolute error for +2 and −2°C?",
    "2°C",
    [
      "0°C",
      "−2°C",
      "4°C"
    ],
    "Average the two magnitudes."
  ],
  [
    "Mean error for +3, −1 and +1°C?",
    "+1°C",
    [
      "+3°C",
      "−1°C",
      "0°C"
    ],
    "The sum is +3°C across three cases."
  ],
  [
    "Most errors are positive. What should you check next?",
    "Whether it persists for comparable seasons and lead times",
    [
      "Whether errors should all be deleted",
      "Only the chart title",
      "Assume it applies to every forecast"
    ],
    "Check the pattern on comparable cases before generalizing."
  ],
  [
    "Models A and B have different verification dates. What makes the comparison fair?",
    "Use dates with data for both",
    [
      "Compare unrelated dates directly",
      "Use only the best day from each",
      "Treat missing data as zero error"
    ],
    "Matched cases reduce differences from the sample itself."
  ],
  [
    "Mean error is zero and MAE is 4°C. What does that mean?",
    "Signed errors average to zero, but their average size is 4°C",
    [
      "Every prediction is exact",
      "All errors are +4°C",
      "The MAE should be negative"
    ],
    "Direction and magnitude are separate metrics."
  ]
]);

addPracticeLesson(forecastReviewLessons,
"rain-table",
"Hits, Misses and False Alarms",
"Read a two-by-two contingency table and choose the right denominator.",
"Explore: Hits, Misses and False Alarms",
[
  [
    "All results",
    "There are 4 hits, 2 misses, 3 false alarms and 11 correct negatives in 20 cases.",
    [
      "Hits / misses",
      "4 / 2"
    ],
    [
      "False alarms / correct negatives",
      "3 / 11"
    ],
    [
      "Total",
      "20 days"
    ]
  ],
  [
    "Observed rain only",
    "Four of six observed events were hits. Detection is about 67%.",
    [
      "Observed rain",
      "6 days"
    ],
    [
      "Hits",
      "4 days"
    ],
    [
      "Detection",
      "About 67%"
    ]
  ],
  [
    "Forecast rain only",
    "Three of seven rain forecasts were false alarms, about 43%.",
    [
      "Forecast rain",
      "7 days"
    ],
    [
      "False alarms",
      "3 days"
    ],
    [
      "False alarm ratio",
      "About 43%"
    ]
  ]
],
"Fictional cases scored against one event threshold and verification window.",
[
  [
    "ECMWF · Forecast verification",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "Define the event",
    "Choose a rainfall threshold, place and time window before scoring. Changing the threshold can change whether a day counts as rain."
  ],
  [
    "Fill the four cells",
    "Hit: rain forecast and observed. Miss: observed without a forecast. False alarm: forecast without observation. Correct negative: neither forecast nor observed."
  ],
  [
    "Choose the denominator",
    "Detection = hits ÷ observed events, or hits plus misses. False alarm ratio = false alarms ÷ forecast events, or hits plus false alarms. Accuracy counts both hits and correct negatives over all cases."
  ],
  [
    "Report trade-offs",
    "A forecast that calls rain more often can detect more events and create more false alarms. A high accuracy alone may hide poor detection when most days are dry."
  ]
],
[
  "Read a two-by-two contingency table and choose the right denominator.",
  "Old: 4 hits, 2 misses, 3 false alarms, 11 correct negatives. New: 5, 1, 5, 9. Compare detection and false alarm ratio.",
  "Detection rises from 4/6 to 5/6. False alarm ratio also rises, from 3/7 to 5/10."
],
[
  [
    "No rain was forecast, but the observed threshold was met. Which cell?",
    "Miss",
    [
      "Hit",
      "False alarm",
      "Correct negative"
    ],
    "The event occurred without being forecast."
  ],
  [
    "Rain was forecast, but the observed threshold was not met. Which cell?",
    "False alarm",
    [
      "Miss",
      "Hit",
      "Correct negative"
    ],
    "A forecast event did not occur."
  ],
  [
    "Four hits and two misses. Detection?",
    "4/6",
    [
      "4/7",
      "2/6",
      "4/20"
    ],
    "The denominator is all observed rain events."
  ],
  [
    "Four hits and three false alarms. False alarm ratio?",
    "3/7",
    [
      "3/6",
      "4/7",
      "3/20"
    ],
    "The denominator is all forecast rain events."
  ],
  [
    "Rain was never forecast and occurred on six days. How many misses?",
    "6 days",
    [
      "0 days",
      "20 days",
      "4 days"
    ],
    "Each observed rainy day was a miss."
  ],
  [
    "The rain threshold rises from 0.1 to 1 mm. What can happen?",
    "Some cases can change cells",
    [
      "The table can never change",
      "Only labels change",
      "Every hit becomes a correct negative"
    ],
    "Marginal observed or forecast amounts can cross the new definition."
  ],
  [
    "Four hits and 11 correct negatives out of 20. Accuracy?",
    "75%",
    [
      "55%",
      "20%",
      "43%"
    ],
    "15 of 20 cases were correctly classified."
  ],
  [
    "Hits and false alarms both rise. What should you report?",
    "Compare detection and false alarm ratio separately",
    [
      "Use only total accuracy",
      "The new method is always better",
      "The old method is always better"
    ],
    "The two metrics capture different sides of the trade-off."
  ]
]);

addPracticeLesson(forecastReviewLessons,
"probability-score",
"Probability Forecasts and the Brier Score",
"Score probabilities and distinguish average error from calibration.",
"Explore: Probability Forecasts and the Brier Score",
[
  [
    "70%, rain occurs",
    "Outcome 1 gives squared error 0.09.",
    [
      "Forecast probability",
      "0.70"
    ],
    [
      "Outcome",
      "1"
    ],
    [
      "Squared error",
      "0.09"
    ]
  ],
  [
    "70%, no rain",
    "Outcome 0 gives squared error 0.49.",
    [
      "Forecast probability",
      "0.70"
    ],
    [
      "Outcome",
      "0"
    ],
    [
      "Squared error",
      "0.49"
    ]
  ],
  [
    "Two-day summary",
    "The mean of 0.09 and 0.49 is 0.29.",
    [
      "Day 1",
      "0.09"
    ],
    [
      "Day 2",
      "0.49"
    ],
    [
      "Brier score",
      "0.29"
    ]
  ]
],
"The two cases use the same precipitation event definition.",
[
  [
    "ECMWF · Forecast verification",
    "https://confluence.ecmwf.int/pages/viewpage.action?pageId=255090983"
  ]
],
[
  [
    "Keep the probability value",
    "Code the outcome as 1 when the event occurs and 0 when it does not. Input 70% as 0.70. Binarizing the forecast loses its confidence information."
  ],
  [
    "Square the gap",
    "For one forecast the squared error is (probability minus outcome) squared. A 70% forecast scores 0.09 if it rains and 0.49 if it stays dry."
  ],
  [
    "Average matched cases",
    "The Brier score is the mean of the squared errors. Lower is better on the same target event and comparable cases. One or two days make a small sample."
  ],
  [
    "Check calibration separately",
    "For many 70% forecasts, check the fraction of cases where rain actually occurred. A score summarizes overall error; calibration asks how observed frequencies match stated probabilities."
  ]
],
[
  "Score probabilities and distinguish average error from calibration.",
  "Forecasts are 80% and 20%, with rain on the first day and no rain on the second. Find the score.",
  "Each squared error is 0.04, so the Brier score is 0.04."
],
[
  [
    "What outcome code is used when rain occurs?",
    "1",
    [
      "0",
      "0.70",
      "100"
    ],
    "The outcome is binary."
  ],
  [
    "How do you enter a 60% forecast?",
    "0.60",
    [
      "60",
      "6",
      "1"
    ],
    "Divide the percent by 100."
  ],
  [
    "70% forecast and rain occurs. Squared error?",
    "0.09",
    [
      "0.49",
      "0.30",
      "0.70"
    ],
    "Square 0.70 − 1."
  ],
  [
    "70% forecast and no rain occurs. Squared error?",
    "0.49",
    [
      "0.09",
      "0.70",
      "0"
    ],
    "Square 0.70 − 0."
  ],
  [
    "Squared errors 0.09 and 0.49. Brier score?",
    "0.29",
    [
      "0.58",
      "0.40",
      "0.09"
    ],
    "Add the errors and divide by two."
  ],
  [
    "On matched cases scores are 0.25 and 0.29. Which has the lower mean squared error?",
    "0.25",
    [
      "0.29",
      "Both equal",
      "Neither can be compared"
    ],
    "Lower is better when the cases and target are matched."
  ],
  [
    "How do you check calibration of many 70% forecasts?",
    "Measure the observed rain fraction in those cases",
    [
      "Use the strongest radar echo",
      "Average the precipitation amounts alone",
      "Count how often the forecast said 70%"
    ],
    "Compare the issued probability with the observed frequency."
  ],
  [
    "Can you apply a two-day result to a new season unchanged?",
    "Use more cases and check new-season data",
    [
      "Yes, two days establish the long-term score",
      "Ignore different event frequencies",
      "Assume the score is always zero"
    ],
    "A tiny sample does not establish out-of-sample performance."
  ]
]);

addPracticeLesson(forecastReviewLessons,
"forecast-audit",
"Case Study: Reviewing a Late Rain Band",
"Verify forecast amount and timing separately and record an improvement.",
"Explore: Case Study: Reviewing a Late Rain Band",
[
  [
    "Six-hour total",
    "Forecast 8 mm and observed 7 mm yield +1 mm error.",
    [
      "Valid window",
      "12:00–18:00"
    ],
    [
      "Forecast / observed",
      "8 / 7 mm"
    ],
    [
      "Total error",
      "+1 mm"
    ]
  ],
  [
    "Start time",
    "15:00 forecast and 17:00 observed give a two-hour delay relative to forecast.",
    [
      "Forecast onset",
      "15:00"
    ],
    [
      "Observed onset",
      "17:00"
    ],
    [
      "Observed delay",
      "2 hours"
    ]
  ],
  [
    "Compare sites",
    "Rain started at 15:00 to the west and 17:00 at the venue. Check successive radar frames.",
    [
      "West station",
      "15:00 onset"
    ],
    [
      "Venue station",
      "17:00 onset"
    ],
    [
      "Next check",
      "Track in radar loop"
    ]
  ]
],
"Fictional reports. Compare the timing and accumulation for the same site and valid window.",
[
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/mrx/radarrainfallestimates"
  ],
  [
    "ECMWF · Forecast verification",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "Separate verification targets",
    "An 8 mm forecast and 7 mm observation differ by +1 mm. A 15:00 forecast start and 17:00 observed start differ by two hours. A good amount can coexist with late observed onset."
  ],
  [
    "Use matching definitions",
    "Match gauge location, valid interval and the threshold defining onset. An hourly gauge report may not reveal the exact minute rain began."
  ],
  [
    "Test a reason with evidence",
    "If rain started on schedule upstream but late in town, compare radar positions and speed along that route. Multiple gauges can show where rain reached the surface."
  ],
  [
    "Write the next action",
    "Name what to check and when. For example, compare the last two pre-event radar frames and the western gauge. Over many events, score the same amount and timing metrics again."
  ]
],
[
  "Verify forecast amount and timing separately and record an improvement.",
  "Forecast 8 mm at 15:00 onset, observed 7 mm at 17:00 onset. State the amount error, timing difference and next check.",
  "The forecast was 1 mm high. Rain was observed two hours after the forecast start. Next time, recheck the approaching band and the first upstream gauge report."
],
[
  [
    "Forecast 8 mm, observed 7 mm. Signed error?",
    "+1 mm",
    [
      "−1 mm",
      "+15 mm",
      "0 mm"
    ],
    "Forecast minus observation is +1 mm."
  ],
  [
    "Start forecast at 15:00, observed at 17:00. What is the difference?",
    "The observed start was two hours later",
    [
      "Rain was two hours early",
      "They match",
      "The observed start was four hours later"
    ],
    "Compare the timestamps in the same time zone."
  ],
  [
    "What does a small total error establish?",
    "Accumulation was close over the specified window",
    [
      "Onset was exact",
      "Every nearby gauge was close",
      "The band followed the exact forecast path"
    ],
    "A total does not show timing or location errors."
  ],
  [
    "An hourly gauge is the only source. What remains uncertain?",
    "The exact minute of first rain",
    [
      "Whether hours exist",
      "The site's location by definition",
      "The forecast's colour"
    ],
    "Sampling frequency limits timing precision."
  ],
  [
    "Rain was on time to the west but late in town. What hypothesis fits?",
    "Track or approach speed changed between the sites",
    [
      "The forecast was necessarily perfect everywhere",
      "The entire storm vanished upstream",
      "The gauges measured temperature"
    ],
    "The location contrast points to motion or development along the path."
  ],
  [
    "What helps test that hypothesis?",
    "Time-matched radar frames and multiple gauges",
    [
      "One satellite image from yesterday",
      "Only the daily high temperature",
      "The venue name alone"
    ],
    "Track the band and compare ground arrival at several sites."
  ],
  [
    "Which improvement is concrete?",
    "Before the event, recheck the last two radar frames and the west gauge",
    [
      "Always make better forecasts",
      "Ignore new observations",
      "Assume today's correction fits every event"
    ],
    "Specify the observations and when to check them."
  ],
  [
    "How do you evaluate long-term improvement?",
    "Compare amount and timing errors across many cases with the same rules",
    [
      "Use only the best case",
      "Change the verification rules each day",
      "Track only total rainfall"
    ],
    "Repeated comparable cases show whether improvements persist."
  ]
]);
