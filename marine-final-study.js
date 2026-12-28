'use strict';

const marineLessons = [];
const finalForecastLessons = [];

addPracticeLesson(marineLessons,
"wind-wave-swell",
"Wind Waves and Swell",
"Distinguish locally generated waves from swell by period and direction.",
"Explore: Wind Waves and Swell",
[
  [
    "Local wind waves",
    "The northwest component has a 5-second period.",
    [
      "Wave type",
      "Wind waves"
    ],
    [
      "Wave period",
      "5 s"
    ],
    [
      "Direction from",
      "Northwest"
    ]
  ],
  [
    "Incoming swell",
    "The west component has a 12-second period.",
    [
      "Wave type",
      "Swell"
    ],
    [
      "Wave period",
      "12 s"
    ],
    [
      "Direction from",
      "West"
    ]
  ],
  [
    "Mixed sea",
    "The buoy can measure both components at once.",
    [
      "Local wind waves",
      "Northwest · 5 s"
    ],
    [
      "Incoming swell",
      "West · 12 s"
    ],
    [
      "Observation site",
      "Same buoy"
    ]
  ]
],
"Idealized wave components at a single buoy.",
[
  [
    "NOAA NDBC · Buoy measurements",
    "https://www.ndbc.noaa.gov/faq/measdes.shtml"
  ],
  [
    "NOAA NDBC · Wind sea and swell",
    "https://www.ndbc.noaa.gov/faq/windsea.shtml"
  ]
],
[
  [
    "Local wind builds waves",
    "Wind transfers energy to water. Stronger winds blowing in a consistent direction for longer over a longer fetch can build a larger local wind sea."
  ],
  [
    "Swell travels",
    "Waves can leave the area that generated them. Longer-period swell can arrive while local winds are weak or blowing from a different direction."
  ],
  [
    "Measure period and direction",
    "Period is the time between successive crests at a fixed spot. A wave direction often reports where waves come from. Check the product convention."
  ],
  [
    "Read a mixed sea",
    "Short-period local waves and longer-period swell can pass the same buoy. Inspect directions, periods and nearby buoy and wind records before attributing a component to a source."
  ]
],
[
  "Distinguish locally generated waves from swell by period and direction.",
  "The buoy shows 5 s waves from northwest and 12 s waves from west. Can both be present?",
  "Yes. The short local wind sea and longer incoming swell can overlap at the same buoy."
],
[
  [
    "What favours growth of local wind waves?",
    "Wind blowing in one direction over water for a sustained time",
    [
      "Wind that never contacts the water",
      "Only the phase of the moon",
      "Only the offshore direction label"
    ],
    "Wind duration and fetch help build waves."
  ],
  [
    "What is wave period?",
    "Time between successive crests at a point",
    [
      "Length from crest to crest",
      "Height from trough to crest",
      "Speed of the buoy"
    ],
    "A period is a time measurement."
  ],
  [
    "A wave is reported as coming from west. Its origin direction?",
    "West",
    [
      "East",
      "North",
      "South"
    ],
    "This product reports source direction."
  ],
  [
    "Why can waves persist after local wind weakens?",
    "Swell generated elsewhere can still arrive",
    [
      "All waves require strong local wind at that moment",
      "The buoy must be broken",
      "Only tides can move water"
    ],
    "Waves travel away from their source."
  ],
  [
    "The buoy shows 5 s and 12 s components. What does this suggest?",
    "Waves with different periods coexist",
    [
      "Only one wave can be present",
      "Periods must be added to 17 s",
      "Every crest is identical"
    ],
    "Multiple wave components can overlap."
  ],
  [
    "Which displayed component has the longer period?",
    "12 seconds",
    [
      "5 seconds",
      "7 seconds",
      "17 seconds"
    ],
    "Compare the component periods directly."
  ],
  [
    "What does fetch influence?",
    "How much local wind waves can grow",
    [
      "The definition of a second",
      "What a compass measures",
      "Only tide level"
    ],
    "Fetch is the distance over which wind blows across water."
  ],
  [
    "What helps trace incoming swell?",
    "Swell direction and period, plus nearby buoy and wind observations",
    [
      "Only air temperature at the beach",
      "Only one day's rain total",
      "Only local gust speed"
    ],
    "Multiple observations help separate distant and local sources."
  ]
], true);

addPracticeLesson(marineLessons,
"buoy-wave-report",
"Reading a Buoy Wave Report",
"Interpret significant wave height, dominant period and direction.",
"Explore: Reading a Buoy Wave Report",
[
  [
    "Sample of twelve waves",
    "The greatest individual height is 3.0 m.",
    [
      "Sample size",
      "12 waves"
    ],
    [
      "Highest wave",
      "3.0 m"
    ],
    [
      "Selected waves",
      "Not yet selected"
    ]
  ],
  [
    "Highest four selected",
    "The four heights total 9.2 m and average 2.3 m.",
    [
      "Selected waves",
      "Highest four waves"
    ],
    [
      "Sum of heights",
      "9.2 m"
    ],
    [
      "Significant wave height",
      "2.3 m"
    ]
  ],
  [
    "Buoy report",
    "Significant height 2.3 m, dominant period 11 s, direction from west.",
    [
      "Significant wave height",
      "2.3 m"
    ],
    [
      "Dominant period",
      "11 s"
    ],
    [
      "Direction from",
      "270° · West"
    ]
  ]
],
"Illustrative sample of twelve waves and their highest-third mean.",
[
  [
    "NOAA NDBC · Buoy measurements",
    "https://www.ndbc.noaa.gov/faq/measdes.shtml"
  ],
  [
    "NOAA NDBC · Wave calculations",
    "https://www.ndbc.noaa.gov/faq/wavecalc.shtml"
  ]
],
[
  [
    "Read an individual height",
    "A wave's height is its vertical crest-to-trough distance. Individual waves vary, so a buoy summary is not the same as the largest wave."
  ],
  [
    "Calculate the sample summary",
    "In a sample analogy, significant wave height is the average of the highest third. In twelve waves choose four. Heights adding to 9.2 m average 2.3 m."
  ],
  [
    "Read period and direction",
    "Dominant period describes the wave component with the most energy. In a source-direction convention, 270° indicates waves from the west."
  ],
  [
    "Keep the location and missing values",
    "Check missing entries instead of interpreting them as zero. Depth, shoreline geometry and exposure can make a harbour differ from an offshore buoy."
  ]
],
[
  "Interpret significant wave height, dominant period and direction.",
  "The four highest waves total 9.2 m. What significant wave height does this sample illustrate?",
  "2.3 m. A single wave in the sample can be higher than the summary."
],
[
  [
    "What is an individual wave height?",
    "Vertical distance from trough to crest",
    [
      "Time between crests",
      "Horizontal distance between crests",
      "Wind speed"
    ],
    "Height is vertical."
  ],
  [
    "How many waves make up the highest third of twelve?",
    "4",
    [
      "3",
      "6",
      "12"
    ],
    "12 ÷ 3 = 4."
  ],
  [
    "The four highest waves total 9.2 m. Their average?",
    "2.3 m",
    [
      "3.0 m",
      "4.6 m",
      "9.2 m"
    ],
    "Divide by four."
  ],
  [
    "Can an individual wave be higher than the significant height?",
    "Yes",
    [
      "No, the summary is the maximum",
      "Only if the direction is east",
      "Only if waves are absent"
    ],
    "An average of large waves can be below the largest."
  ],
  [
    "What does dominant period describe?",
    "The period of the most energetic wave component",
    [
      "The highest wave's height",
      "Duration of the wind forecast",
      "Time until sunrise"
    ],
    "It is selected from the wave energy distribution."
  ],
  [
    "Direction 270° uses the source convention. Where do waves come from?",
    "West",
    [
      "East",
      "North",
      "South"
    ],
    "270° corresponds to west."
  ],
  [
    "A report field is blank. What should you do?",
    "Check whether the value is missing or unmeasured",
    [
      "Treat it as zero",
      "Copy a neighbouring field",
      "Assume the direction is north"
    ],
    "A blank is not a measured value."
  ],
  [
    "Why can harbour conditions differ from an offshore buoy?",
    "Depth, coast shape and exposure can alter waves",
    [
      "Every location gets the same waves",
      "A buoy measures only wind",
      "The coast changes the units"
    ],
    "Waves respond to local bathymetry and shelter."
  ]
], true);

addPracticeLesson(marineLessons,
"marine-report",
"Case Study: After the Local Wind Eases",
"Read wind, significant wave height and dominant period together.",
"Explore: Case Study: After the Local Wind Eases",
[
  [
    "08:00 observation",
    "Wind 28 km/h, significant height 1.8 m, dominant period 5 s.",
    [
      "Wind speed",
      "28 km/h"
    ],
    [
      "Significant wave height",
      "1.8 m"
    ],
    [
      "Dominant period",
      "5 s"
    ]
  ],
  [
    "14:00 observation",
    "Wind 12 km/h, height 2.4 m, period 12 s.",
    [
      "Wind speed",
      "12 km/h"
    ],
    [
      "Significant wave height",
      "2.4 m"
    ],
    [
      "Dominant period",
      "12 s"
    ]
  ],
  [
    "20:00 observation",
    "Wind 8 km/h, height 1.7 m, period still 12 s.",
    [
      "Wind speed",
      "8 km/h"
    ],
    [
      "Significant wave height",
      "1.7 m"
    ],
    [
      "Dominant period",
      "12 s"
    ]
  ]
],
"Fictional buoy observations. Height, wind and period have different units.",
[
  [
    "NOAA NDBC · Buoy measurements",
    "https://www.ndbc.noaa.gov/faq/measdes.shtml"
  ],
  [
    "NOAA NDBC · Wave calculations",
    "https://www.ndbc.noaa.gov/faq/wavecalc.shtml"
  ],
  [
    "NOAA NDBC · Wind sea and swell",
    "https://www.ndbc.noaa.gov/faq/windsea.shtml"
  ]
],
[
  [
    "Compare all three series",
    "From 08:00 to 14:00 wind weakens from 28 to 12 km/h. Significant wave height rises from 1.8 to 2.4 m, and dominant period increases from 5 to 12 s."
  ],
  [
    "Interpret the period shift",
    "The longer period suggests a longer-period component became more prominent. Incoming swell is one possibility. Use wave direction and neighbouring buoy records to test it."
  ],
  [
    "Follow later evolution",
    "At 20:00 the wave height is 1.7 m and the period remains 12 s. Height declined while the dominant time scale stayed the same."
  ],
  [
    "Keep the report local",
    "An offshore buoy may differ from a harbour because depth and coastline shape alter waves. Report the buoy readings, then distinguish interpretation from direct observations."
  ]
],
[
  "Read wind, significant wave height and dominant period together.",
  "How did wind and waves change from the morning?",
  "Wind fell by 16 km/h, significant height rose by 0.6 m and dominant period increased by 7 s."
],
[
  [
    "How much did wind fall from 28 to 12 km/h?",
    "16 km/h",
    [
      "12 km/h",
      "28 km/h",
      "40 km/h"
    ],
    "28 − 12 = 16 km/h."
  ],
  [
    "How did wave height change from 1.8 to 2.4 m?",
    "It rose 0.6 m",
    [
      "It fell 0.6 m",
      "It rose 4.2 m",
      "It stayed constant"
    ],
    "2.4 − 1.8 = 0.6 m."
  ],
  [
    "What does a dominant period shift from 5 s to 12 s suggest?",
    "A longer-period component became dominant",
    [
      "All waves stopped",
      "The buoy moved exactly 7 m",
      "Wind necessarily increased"
    ],
    "The most energetic wave time scale changed."
  ],
  [
    "When was the greatest sampled significant height?",
    "14:00",
    [
      "08:00",
      "20:00",
      "All equal"
    ],
    "2.4 m is the highest shown."
  ],
  [
    "What changed from 14:00 to 20:00?",
    "Height fell while period stayed the same",
    [
      "Both rose",
      "Height stayed the same while period fell",
      "Both stayed the same"
    ],
    "The 12 s period persists as the height falls."
  ],
  [
    "What would help identify incoming swell?",
    "Direction and period plus nearby buoy time series",
    [
      "Only local air temperature",
      "One sunrise time",
      "Only the minimum wind speed"
    ],
    "Independent observations can track a wave component."
  ],
  [
    "Can the harbour differ from the buoy?",
    "Yes, depth and harbour geometry can change the waves",
    [
      "No, wave conditions are universal",
      "Only if both use different clocks",
      "Only if the buoy breaks"
    ],
    "Local exposure and bathymetry matter."
  ],
  [
    "Which is an accurate 14:00 summary?",
    "Wind weakened while height and dominant period increased",
    [
      "Wind and waves all weakened",
      "Wave period fell to 5 s",
      "The tide height is known from these numbers"
    ],
    "The variables did not all move in the same direction."
  ]
], true);

addPracticeLesson(finalForecastLessons,
"final-first-brief",
"Draft the Afternoon Forecast",
"Combine the surface analysis, probability and latest observations into a usable forecast.",
"Explore: Draft the Afternoon Forecast",
[
  [
    "09:00 surface analysis",
    "The cold front is west of Solpo; the event is 15:00–17:00.",
    [
      "Source",
      "09:00 surface analysis"
    ],
    [
      "Front",
      "West of Solpo"
    ],
    [
      "Event",
      "15:00–17:00"
    ]
  ],
  [
    "Afternoon forecast",
    "60% chance from 15:00 to 18:00; estimated onset around 16:00.",
    [
      "Valid window",
      "15:00–18:00"
    ],
    [
      "Precipitation chance",
      "60%"
    ],
    [
      "Estimated onset",
      "Around 16:00"
    ]
  ],
  [
    "Morning observation and next check",
    "Gauge 0 mm; forecast total 6 mm for 15:00–18:00; check again at 13:00.",
    [
      "09:00 venue gauge",
      "0 mm"
    ],
    [
      "Forecast total",
      "15:00–18:00 6 mm"
    ],
    [
      "Next update",
      "13:00"
    ]
  ]
],
"Fictional forecast and surface analysis for Solpo.",
[
  [
    "NWS · Radar rainfall estimates",
    "https://www.weather.gov/mrx/radarrainfallestimates"
  ],
  [
    "ECMWF · Forecast evaluation",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "Start with the decision",
    "The Solpo outdoor event runs from 15:00 to 17:00. Note which observations and forecasts apply to that location and which apply to a broader window."
  ],
  [
    "Read the morning evidence",
    "The 09:00 analysis places a cold front west of Solpo. An onsite gauge reads 0 mm for its observation interval. Neither establishes afternoon onset."
  ],
  [
    "Write a conditional outlook",
    "The 15:00–18:00 forecast gives a 60% chance of measurable precipitation and 6 mm forecast accumulation. A start around 16:00 is an estimate to revisit with radar and nearby gauges."
  ],
  [
    "Keep a record of your reasoning",
    "Record the issue time, source, event window and next update. Preserve the draft so you can later compare it with the revision and observations."
  ]
],
[
  "Combine the surface analysis, probability and latest observations into a usable forecast.",
  "Use the 09:00 front position and the afternoon forecast. State one observation, one outlook and one update action.",
  "The front is west of town at 09:00. Rain may start around 16:00, with 60% chance for 15:00–18:00. Recheck the radar and western gauge at 13:00."
],
[
  [
    "What does the 09:00 surface analysis show?",
    "Analysed front location",
    [
      "Exact 16:00 rainfall",
      "Which roads will flood",
      "Tomorrow's observed gust"
    ],
    "A surface analysis describes the current pattern."
  ],
  [
    "What does 60% mean here?",
    "Chance of the defined precipitation during that window at Solpo",
    [
      "Rain for 60% of the event hours",
      "6 mm with certainty",
      "60% of every nearby street becomes wet"
    ],
    "The event has a location, period and threshold."
  ],
  [
    "What does the morning zero gauge show?",
    "The site was dry during the measured interval",
    [
      "The afternoon must be dry",
      "The front has no precipitation",
      "The model is necessarily wrong"
    ],
    "A measured interval does not forecast later conditions."
  ],
  [
    "What verifies the 15:00–18:00 accumulation?",
    "Solpo gauge total for 15:00–18:00",
    [
      "Yesterday's daily total",
      "An upstream total from a different interval",
      "Only the model forecast"
    ],
    "Verify matching place, variable and window."
  ],
  [
    "How should you communicate estimated onset?",
    "Say around 16:00 and specify the next position and motion check",
    [
      "Guarantee an exact minute",
      "Report it as already observed",
      "Withhold the assumptions"
    ],
    "The estimate may change as the band develops."
  ],
  [
    "Compare the event and forecast windows.",
    "They overlap but cover different periods",
    [
      "Both end at 17:00",
      "They have no overlap",
      "Both start at 16:00"
    ],
    "The event ends one hour before the forecast window."
  ],
  [
    "Which sources are useful for the next update?",
    "Successive radar frames and western gauge reports",
    [
      "Only monthly climate normals",
      "Only sunrise time",
      "Only the archived issue title"
    ],
    "Use current evidence along the expected path."
  ],
  [
    "Why save the first draft?",
    "To see why the forecast changed and verify it later",
    [
      "To prevent all updates",
      "To erase earlier assumptions",
      "To avoid comparing with observations"
    ],
    "Version history makes forecast changes traceable."
  ]
], true);

addPracticeLesson(finalForecastLessons,
"final-revise",
"Update the Forecast With New Observations",
"Recalculate arrival and assess whether the updated path reaches Solpo.",
"Explore: Update the Forecast With New Observations",
[
  [
    "Earlier approach",
    "The edge closes 18 km in half an hour: 36 km/h.",
    [
      "Previous position",
      "60 km"
    ],
    [
      "Latest position",
      "42 km"
    ],
    [
      "Approach speed",
      "36 km/h"
    ]
  ],
  [
    "Slower approach",
    "The edge closes 6 km in half an hour: 12 km/h.",
    [
      "Previous position",
      "42 km"
    ],
    [
      "Latest position",
      "36 km"
    ],
    [
      "Approach speed",
      "12 km/h"
    ]
  ],
  [
    "Northward turn",
    "The new path may miss Solpo. Its local gauge still reads 0 mm.",
    [
      "New track",
      "North of Solpo"
    ],
    [
      "Venue gauge",
      "Still 0 mm"
    ],
    [
      "Next check",
      "15:00 radar and gauge"
    ]
  ]
],
"Fictional radar positions and estimates conditional on the motion.",
[
  [
    "NWS · Radar rainfall estimates",
    "https://www.weather.gov/mrx/radarrainfallestimates"
  ]
],
[
  [
    "Revisit the original speed",
    "The leading edge closes from 60 to 42 km in half an hour. That suggests 36 km/h and a projected arrival around 14:40 if maintained."
  ],
  [
    "Recalculate using the latest motion",
    "The next half hour closes only 6 km, from 42 to 36 km. That is 12 km/h. Another 36 km would take three hours at that pace, putting the estimate near 17:00."
  ],
  [
    "Check direction before trusting a time",
    "The band then turns north of Solpo. Reassess whether it intersects town before reporting the projected time. The local gauge has still recorded zero so far."
  ],
  [
    "Document the update",
    "Name what changed, what remains uncertain and the next data to inspect. Follow the same band edge at a common map scale and use local gauges to verify surface arrival."
  ]
],
[
  "Recalculate arrival and assess whether the updated path reaches Solpo.",
  "The new speed suggests around 17:00, then radar shows a northward turn. What should your update say?",
  "17:00 is conditional on the band still reaching Solpo. Check its new track and the next gauge observation."
],
[
  [
    "The distance falls from 60 to 42 km in 30 minutes. Speed?",
    "36 km/h",
    [
      "18 km/h",
      "42 km/h",
      "12 km/h"
    ],
    "18 km divided by 0.5 h is 36 km/h."
  ],
  [
    "Using the earlier 36 km/h approach from 42 km at 13:30, approximate arrival?",
    "Around 14:40",
    [
      "Around 13:40",
      "Around 17:00",
      "Exactly 18:00"
    ],
    "42 km at 36 km/h takes about 70 minutes."
  ],
  [
    "Distance falls from 42 to 36 km in half an hour. New speed?",
    "12 km/h",
    [
      "6 km/h",
      "36 km/h",
      "72 km/h"
    ],
    "6 km divided by 0.5 h is 12 km/h."
  ],
  [
    "At 14:00 the band is 36 km away, closing at 12 km/h. Conditional arrival?",
    "Around 17:00",
    [
      "Around 14:40",
      "Around 15:00",
      "Around 20:00"
    ],
    "36 ÷ 12 = three hours."
  ],
  [
    "The band turns north. What should you reassess?",
    "Whether the new path intersects Solpo",
    [
      "Only the older speed",
      "Only the rain probability label",
      "Whether the gauge has changed its units"
    ],
    "A travel time only applies along a path that reaches the site."
  ],
  [
    "How should you compare the radar frames?",
    "Track the same edge at the same scale",
    [
      "Compare centre to edge at unrelated scales",
      "Use just the brightest pixel regardless of location",
      "Ignore frame times"
    ],
    "Matched features make the displacement meaningful."
  ],
  [
    "What does the still-dry gauge establish?",
    "The site was dry so far; later rain remains possible",
    [
      "Solpo is guaranteed dry all day",
      "The entire radar band is false",
      "Rain has already started"
    ],
    "The observation describes only its interval and site."
  ],
  [
    "What belongs in the revision?",
    "Reason for the change, next check time and data to inspect",
    [
      "Only an updated number",
      "Only the original headline",
      "A guarantee that the new track will hold"
    ],
    "Keep the update reproducible and conditional."
  ]
], true);

addPracticeLesson(finalForecastLessons,
"final-verify",
"Verify the Forecast and Keep the Evidence",
"Evaluate onset, amount and probability using matching definitions and records.",
"Explore: Verify the Forecast and Keep the Evidence",
[
  [
    "Onset check",
    "Representative forecast 16:00, first observed rain 17:05.",
    [
      "Morning forecast",
      "Around 16:00"
    ],
    [
      "Observed onset",
      "17:05"
    ],
    [
      "Onset difference",
      "+65 min"
    ]
  ],
  [
    "Accumulation check",
    "6 mm forecast versus 3 mm observed for 15:00–18:00.",
    [
      "Forecast total",
      "6 mm"
    ],
    [
      "Observed total",
      "3 mm"
    ],
    [
      "Forecast − observed",
      "+3 mm"
    ]
  ],
  [
    "Event versus forecast window",
    "Rain began at 17:05, after the event but inside the forecast window.",
    [
      "Event",
      "15:00–17:00"
    ],
    [
      "First rain",
      "17:05"
    ],
    [
      "Window containing rain",
      "Within 15:00–18:00 forecast"
    ]
  ]
],
"Fictional verification data. Note the different event and forecast windows.",
[
  [
    "NWS · Radar rainfall estimates",
    "https://www.weather.gov/mrx/radarrainfallestimates"
  ],
  [
    "ECMWF · Forecast evaluation",
    "https://www.ecmwf.int/en/research/modelling-and-prediction/forecast-evaluation"
  ]
],
[
  [
    "Compare onset times",
    "The initial estimate was around 16:00 and first observed rain was at 17:05. Relative to the representative time, onset was 65 minutes later. Define the permissible window and measurable-rain threshold before deciding whether an approximate onset was a hit."
  ],
  [
    "Compare precipitation totals",
    "For 15:00–18:00 the forecast was 6 mm and the observation was 3 mm. Forecast minus observation is +3 mm, so the forecast was high."
  ],
  [
    "Compare valid periods",
    "The event ended at 17:00 but the forecast window ran until 18:00. Rain at 17:05 is outside the event and inside the forecast window. For a 60% forecast with observed rain, squared error is (0.60 − 1)² = 0.16."
  ],
  [
    "Improve the next forecast",
    "One outcome does not establish probability calibration. Over many cases, compare observed frequencies and keep the original and revised estimates. In this event check whether the southern edge or newly developed rain moved differently from the main band."
  ]
],
[
  "Evaluate onset, amount and probability using matching definitions and records.",
  "Report onset, amount and one improvement for this case.",
  "Onset was 65 minutes later than the representative estimate and the total was overforecast by 3 mm. Next time track the approaching edge and new development separately."
],
[
  [
    "Estimated onset 16:00, observation 17:05. What changed?",
    "Observed onset was 65 minutes later",
    [
      "Observed onset was 65 minutes earlier",
      "No difference",
      "Exactly five minutes later"
    ],
    "One hour and five minutes elapsed."
  ],
  [
    "Forecast 6 mm and observed 3 mm. Signed error?",
    "+3 mm",
    [
      "−3 mm",
      "0 mm",
      "+9 mm"
    ],
    "Forecast minus observation is positive three."
  ],
  [
    "Rain begins at 17:05. Which window contains the onset?",
    "The 15:00–18:00 forecast window only",
    [
      "The 15:00–17:00 event only",
      "Both windows",
      "Neither window"
    ],
    "17:05 is after 17:00 but before 18:00."
  ],
  [
    "For a 60% forecast followed by rain, what is the squared error?",
    "0.16",
    [
      "0.36",
      "0.40",
      "0.60"
    ],
    "Square 0.60 − 1."
  ],
  [
    "What makes an approximate onset forecast verifiable?",
    "Define the allowed timing window and precipitation onset threshold",
    [
      "Assume “around” always means an exact minute",
      "Ignore first observation time",
      "Change the threshold after seeing the event"
    ],
    "Define the match before scoring it."
  ],
  [
    "What tests calibration of 60% forecasts?",
    "Observed event frequency across many comparable cases",
    [
      "One individual result",
      "Only today’s total rainfall",
      "Only the number of forecast maps"
    ],
    "Compare the probability with outcomes over many cases."
  ],
  [
    "What should you look for when refining the track diagnosis?",
    "The southern edge and the path of newly developing precipitation",
    [
      "Only the storm's name",
      "Only one morning temperature",
      "Only the final gauge amount"
    ],
    "Different parts of the band may evolve differently."
  ],
  [
    "Which verification note is most useful?",
    "Onset was 65 minutes late, forecast total 3 mm high; check the edge and track separately next time",
    [
      "The forecast was fine",
      "Everything failed equally",
      "Only the probability mattered"
    ],
    "It separates measured errors and gives a concrete next step."
  ]
], true);
