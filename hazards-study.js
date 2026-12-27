'use strict';

const hazardLessons = [];

function hazard(theme, title, opening, labTitle, states, caption, sources, chapters, guided, questions) {
  const id = 'met-101-' + theme;
  const prompts = questions.slice(0, 3).map(([prompt, answer, , rubric], index) =>
    ({ prompt, points: [2, 3, 3][index], answer, rubric }));
  hazardLessons.push({
    id, theme, title, intro: opening, heading: 'Read the evidence', opening: '', notes: [], labTitle,
    instructions: 'Switch scenarios and compare the observations.',
    states: states.map(([label, detail, values]) => ({ label, detail, values })),
    caption, sources, takeaway: ['Key takeaway', caption], questions: prompts
  });
  addStudy(id, [guided[0], 'Identify the evidence that supports your conclusion.'], chapters, guided.slice(1), questions);
}

hazard("winter-precip",
"Snow, Ice Pellets and Freezing Rain",
"Use the full temperature profile to identify precipitation type.",
"Explore: Snow, Ice Pellets and Freezing Rain",
[
  [
    "Cold throughout",
    "Snow stays below freezing all the way down.",
    [
      -2,
      -3,
      -6,
      -9
    ]
  ],
  [
    "Shallow cold surface layer",
    "Melted drops may remain liquid until they hit a freezing surface.",
    [
      -2,
      2,
      3,
      -9
    ]
  ],
  [
    "Deep cold surface layer",
    "Melted drops may refreeze into ice pellets before reaching the ground.",
    [
      -2,
      -3,
      3,
      -9
    ]
  ]
],
"Illustrative profiles. Particle size, layer depth and time spent in each layer also matter.",
[
  [
    "NOAA / NWS · Snow, Ice Pellets and Freezing Rain",
    "https://www.weather.gov/fsd/winter_preparedness"
  ]
],
[
  [
    "Follow a snowflake downward",
    "Surface air at −2°C does not tell you what happened higher up. Snow is likely to survive if its entire path stays below freezing. A sufficiently warm, deep layer can melt it."
  ],
  [
    "Where does the water refreeze?",
    "Drops that refreeze before reaching the ground become ice pellets. Drops falling through a shallow cold layer may remain supercooled and freeze on contact as freezing rain. Layer depth and time spent in it matter."
  ],
  [
    "Read the 0°C line",
    "On the profile, traces to the right of 0°C show above-freezing air. Follow the trace from cloud height down, checking the depth of each layer. The graph is a simplified snapshot."
  ],
  [
    "Air and surface temperature",
    "A bridge deck can be colder than the air a sensor measures. Match the sounding to the time and place of the precipitation, and confirm what actually reached the ground."
  ]
],
[
  "Use the full temperature profile to identify precipitation type.",
  "Compare two cold layers",
  "Snow melts completely aloft. One site has a shallow cold layer below, the other a deep cold layer. What can reach each site?",
  "Shallow: supercooled liquid and possible freezing rain. Deep: drops have more time to refreeze into ice pellets."
],
[
  [
    "Which profile best supports snow reaching a −2°C surface?",
    "The entire fall path is below freezing",
    [
      "A deep warm layer over a shallow cold layer",
      "A deep warm layer reaches the surface",
      "A single −2°C reading with no profile"
    ],
    "Snow is less likely to melt in a fully subfreezing column."
  ],
  [
    "Snow melts aloft and encounters a very shallow cold surface layer. Likeliest type?",
    "Freezing rain",
    [
      "Ice pellets",
      "Unmelted snow",
      "Growing hail"
    ],
    "There may be little time for drops to refreeze in the air."
  ],
  [
    "The cold layer deepens below the same warm layer. Which type becomes more likely?",
    "Ice pellets",
    [
      "Freezing rain",
      "Ordinary warm rain",
      "Unmelted original flakes"
    ],
    "Drops have longer to refreeze before reaching the surface."
  ],
  [
    "Why look to the right of 0°C on the graph?",
    "Find air layers where particles can melt",
    [
      "Find the strongest gusts",
      "Find the fog depth",
      "Find the station pressure"
    ],
    "That side shows air above freezing."
  ],
  [
    "Which data help distinguish snow from freezing rain?",
    "A temperature profile close in time and place",
    [
      "Only the sunrise time",
      "Only one surface temperature",
      "The previous week's wind"
    ],
    "The full fall path controls melting and refreezing."
  ],
  [
    "A bridge is icy while air is 1°C. What's possible?",
    "The bridge and air have different temperatures",
    [
      "Ice can never exist if air is 1°C",
      "The bridge must be warmer than the air",
      "The thermometer must use the wrong units"
    ],
    "A bridge surface can have a different energy balance."
  ],
  [
    "The sounding was at 06:00 and precipitation changed at noon. What next?",
    "Check a newer profile and surface reports around noon",
    [
      "Use only the old profile",
      "Assume every layer stayed fixed",
      "Discard the precipitation report"
    ],
    "Air layers can change in six hours."
  ],
  [
    "Which clue separates ice pellets and freezing rain?",
    "Whether ice falls or liquid freezes on contact",
    [
      "Only the sound of wind",
      "The day's maximum temperature",
      "The colour of the weather map"
    ],
    "The distinguishing feature is where freezing happens."
  ]
]);

hazard("fog",
"Fog and Visibility",
"Distinguish radiation fog from advection fog and interpret actual visibility.",
"Explore: Fog and Visibility",
[
  [
    "Clear, calm dawn",
    "Valley air cools to its 5°C dew point. Visibility is 300 m.",
    [
      5,
      5,
      0.3
    ]
  ],
  [
    "Moist wind over a cold coast",
    "Incoming air cools to its 9°C dew point. Visibility is 500 m.",
    [
      9,
      9,
      0.5
    ]
  ],
  [
    "Warmer valley in daylight",
    "Air is 10°C and dew point 5°C. Visibility is 8 km.",
    [
      10,
      5,
      8
    ]
  ]
],
"Visibility values are local observations in a fictional comparison.",
[
  [
    "NOAA / NWS · Fog and Visibility",
    "https://www.weather.gov/safety/fog-radiation"
  ],
  [
    "NOAA / NWS · Fog and Visibility (2)",
    "https://www.weather.gov/safety/fog-advection"
  ]
],
[
  [
    "Measure the visibility",
    "Visibility describes how far you can see horizontally. Fog consists of tiny droplets near the surface. A station reading gives local conditions and may differ sharply nearby."
  ],
  [
    "Radiation fog",
    "On a clear, calm night the ground can lose infrared energy. Nearby air cools toward its dew point. Shallow fog can collect in a valley while a hill above it stays clear."
  ],
  [
    "Advection fog",
    "Moist air can move across a colder surface, cool and approach saturation. This can happen in a coastal breeze and does not require a calm, clear night."
  ],
  [
    "Track two variables separately",
    "Temperature minus dew point is a saturation clue, not a visibility reading. Compare measured visibility and the spread at the same station through time."
  ]
],
[
  "Distinguish radiation fog from advection fog and interpret actual visibility.",
  "Compare valley and coast",
  "One valley has 300 m visibility after a clear night. A coast has 500 m as moist air flows over a cold surface. Identify the mechanisms.",
  "Valley: radiation cooling. Coast: advection over a cold surface. Both can bring air to saturation."
],
[
  [
    "Temperature and dew point are both 6°C. What can you infer directly?",
    "Air at the station is near saturation",
    [
      "Visibility must be zero",
      "It must be raining",
      "The whole region has fog"
    ],
    "The spread is zero; measure visibility separately."
  ],
  [
    "Temperature falls from 9°C to 6°C at a 5°C dew point. How does the spread change?",
    "4°C to 1°C",
    [
      "1°C to 4°C",
      "5°C to 3°C",
      "It is unchanged"
    ],
    "Subtract the dew point from each temperature."
  ],
  [
    "Which evidence supports radiation fog?",
    "Clear night, light winds and surface cooling",
    [
      "Strong midday heating",
      "Warm wind over an even warmer surface",
      "Rapid pressure rise alone"
    ],
    "The ground can cool nearby air to saturation."
  ],
  [
    "Fog moves onshore during cloudy, windy weather. What mechanism fits?",
    "Moist air moving over a colder surface",
    [
      "Nighttime radiation alone",
      "Dry air being heated",
      "Snow melting aloft"
    ],
    "Advection fog can develop in moving air."
  ],
  [
    "A valley reports 300 m visibility and a hill 8 km. Why?",
    "Shallow fog can fill the valley below the hill",
    [
      "One station is necessarily broken",
      "Visibility must match at both sites",
      "The hill must be inside thicker fog"
    ],
    "Shallow fog can vary dramatically with elevation."
  ],
  [
    "It warms during the day but visibility remains poor. What next?",
    "Check incoming moisture, fog depth and recent visibility",
    [
      "Assume visibility has recovered",
      "Use only yesterday's temperature",
      "Treat warming as proof of drying"
    ],
    "Moist air can continue arriving."
  ],
  [
    "How many metres is 0.5 km?",
    "500 m",
    [
      "50 m",
      "5 m",
      "5,000 m"
    ],
    "Multiply kilometres by 1,000."
  ],
  [
    "What best shows whether local fog is clearing quickly?",
    "Same-station visibility and temperature/dew point at 30-minute intervals",
    [
      "One reading from a distant airport",
      "Today's maximum wind only",
      "A monthly visibility average"
    ],
    "A local time series shows the change."
  ]
]);

hazard("gusts",
"Mean Wind and Gusts",
"Compare wind observations using consistent units, intervals and exposure.",
"Explore: Mean Wind and Gusts",
[
  [
    "Steady wind",
    "Mean 25 km/h; peak gust 34 km/h.",
    [
      25,
      34
    ]
  ],
  [
    "Intermittent gusts",
    "Mean 25 km/h; peak gust 60 km/h.",
    [
      25,
      60
    ]
  ],
  [
    "Sustained stronger wind",
    "Mean 48 km/h; peak gust still 60 km/h.",
    [
      48,
      60
    ]
  ]
],
"Compare the mean and peak from the same observation interval.",
[
  [
    "NOAA / NWS · Mean Wind and Gusts",
    "https://forecast.weather.gov/glossary.php?word=GUST"
  ]
],
[
  [
    "Mean versus peak",
    "Mean wind averages measurements over an interval. A gust describes a brief peak. A station can report a modest mean and strong gusts in the same interval."
  ],
  [
    "Where a gust may come from",
    "A shower downdraft can spread near the ground, creating a sudden wind shift and gust. A temperature drop alongside the gust supports that explanation, especially with radar or upstream observations."
  ],
  [
    "Where the sensor sits",
    "Buildings and trees can shelter a sensor or channel the flow. Check instrument height and exposure before comparing nearby reports."
  ],
  [
    "Match units and windows",
    "Divide km/h by 3.6 to get m/s. Compare gust with gust and mean with mean for the same interval; use rapid samples to see whether peaks repeated."
  ]
],
[
  "Compare wind observations using consistent units, intervals and exposure.",
  "Compare two wind reports",
  "A reports mean 25 and gust 60 km/h. B reports mean 48 and gust 60 km/h. What changed?",
  "Mean wind is higher at B. Both reported the same peak."
],
[
  [
    "What does mean 25 and gust 60 km/h say?",
    "The average was 25 and a brief peak reached 60",
    [
      "Wind stayed at 60",
      "Wind never exceeded 25",
      "The mean was 60"
    ],
    "A peak represents a much shorter interval."
  ],
  [
    "Convert 72 km/h to m/s.",
    "20 m/s",
    [
      "72 m/s",
      "10 m/s",
      "36 m/s"
    ],
    "72 divided by 3.6 equals 20."
  ],
  [
    "Means are 25 and 48, with gusts of 60 in both cases. What changed?",
    "The mean wind over the observation interval",
    [
      "The peak gust",
      "The observation units",
      "The peak direction necessarily changed"
    ],
    "Only the average differs in the reports."
  ],
  [
    "A cool shower approaches, temperature falls and wind shifts. What mechanism fits?",
    "A downdraft spreading out at ground level",
    [
      "A change in the units",
      "Air becoming saturated in every layer",
      "Heat rising from the sensor itself"
    ],
    "Cool outflow can produce a gust and wind shift."
  ],
  [
    "An exposed station records a stronger gust than a sheltered one. What should you compare?",
    "Exposure, sensor height and observation time",
    [
      "Only station names",
      "Only daytime maximum temperature",
      "Only air pressure"
    ],
    "Different exposures can alter the recorded wind."
  ],
  [
    "Where does a west wind come from?",
    "West",
    [
      "East",
      "North",
      "South"
    ],
    "Wind direction names its origin."
  ],
  [
    "Can a morning gust of 60 and an afternoon mean of 48 give the afternoon gust?",
    "No; use an afternoon gust report or time series",
    [
      "Yes, 60",
      "Yes, 48",
      "Yes, 108"
    ],
    "The two reports describe different quantities and times."
  ],
  [
    "What shows whether brief gusts repeated?",
    "Wind speeds sampled at short intervals",
    [
      "A daily mean",
      "One maximum only",
      "One cloud image"
    ],
    "Frequent sampling can resolve multiple peaks."
  ]
]);

hazard("hazard-briefing",
"Case Study: Overlapping Hazards",
"Turn time-matched observations into a briefing with clear limits.",
"Explore: Case Study: Overlapping Hazards",
[
  [
    "07:00 · Valley",
    "Visibility 0.3 km, no precipitation, gust 18 km/h.",
    [
      7,
      0.3,
      18,
      "No precipitation"
    ]
  ],
  [
    "12:00 · Precipitation begins",
    "Visibility 4 km, freezing rain reported, gust 28 km/h.",
    [
      12,
      4,
      28,
      "Freezing rain reported"
    ]
  ],
  [
    "16:00 · Stronger winds",
    "Visibility 8 km, rain reported, gust 65 km/h.",
    [
      16,
      8,
      65,
      "Rain observed"
    ]
  ]
],
"Fictional observations at three times. Each measurement describes its own interval.",
[
  [
    "NOAA / NWS · Case Study: Overlapping Hazards",
    "https://www.weather.gov/otx/Winter_Weather_Terms"
  ],
  [
    "NOAA / NWS · Case Study: Overlapping Hazards (2)",
    "https://www.weather.gov/box/product_descriptions"
  ]
],
[
  [
    "Keep the timeline",
    "At 07:00 visibility was very low. At 12:00 a freezing-rain report changed the concern to surface icing. At 16:00 visibility improved but gusts increased."
  ],
  [
    "Support each claim",
    "Name the location and the measurement or report. A freezing-rain report supports an icing concern but does not show that every road froze. Check surface observations for that claim."
  ],
  [
    "Separate observed and expected",
    "Write past measurements in the observation part. Any future change belongs in the forecast, with a location, valid time and source."
  ],
  [
    "Set up the next update",
    "Identify what could change the message: another visibility reading, a road surface report or a new gust measurement. Check official notices for the area and time you are discussing."
  ]
],
[
  "Turn time-matched observations into a briefing with clear limits.",
  "Write an afternoon update",
  "Compare the 07:00 valley observation with the 16:00 report. What can you safely say about the changes?",
  "Visibility improved from 0.3 to 8 km, while the peak gust rose from 18 to 65 km/h. Improved visibility does not remove a wind concern."
],
[
  [
    "What summarizes the 07:00 observation?",
    "Valley visibility was low at 0.3 km",
    [
      "It was 8 km everywhere",
      "Freezing rain was confirmed at all sites",
      "The wind was already gusting to 65 km/h"
    ],
    "Use the location and measured value."
  ],
  [
    "What concern follows from the noon freezing-rain report?",
    "Possible icing on surfaces",
    [
      "All roads certainly flooded",
      "Visibility must be zero",
      "Humidity must have dropped to zero"
    ],
    "Supercooled droplets can freeze on contact."
  ],
  [
    "How should you report the 16:00 gust?",
    "The gust reached 65 km/h during that observation interval",
    [
      "Wind stayed at 65 all afternoon",
      "The daily mean was 65",
      "Every site reported 65"
    ],
    "A gust is a brief peak at the reporting site."
  ],
  [
    "What confirms whether a particular road froze at noon?",
    "A surface condition report and temperature for that road",
    [
      "Visibility alone",
      "The valley's peak gust",
      "A daily rainfall total"
    ],
    "Icing depends on local surface conditions."
  ],
  [
    "What checks whether the coast also had morning fog?",
    "Coastal visibility and wind near 07:00",
    [
      "Only noon valley precipitation",
      "Afternoon gust speed",
      "A monthly rainfall normal"
    ],
    "Match place and time to the claim."
  ],
  [
    "Which of the three times had the lowest visibility?",
    "07:00",
    [
      "12:00",
      "16:00",
      "All three were equal"
    ],
    "0.3 km is below 4 and 8 km."
  ],
  [
    "What does visibility of 8 km with gusts of 65 km/h support?",
    "Wind can still matter when visibility is good",
    [
      "All hazards ended",
      "The gust must be a mean",
      "The station cannot measure both"
    ],
    "Different hazards can change independently."
  ],
  [
    "What should you check before citing an active official notice?",
    "Area, valid time and local guidance",
    [
      "Only the headline colour",
      "Only the nearest city name",
      "Last year's notice"
    ],
    "Coverage and timing determine relevance."
  ]
]);
