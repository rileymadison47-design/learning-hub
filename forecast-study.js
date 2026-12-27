'use strict';

addStudy("met-101-radar",
[
  "Distinguish reflectivity, estimated rainfall and gauge totals."
],
[
  [
    "What a radar samples",
    "A radar sends pulses and listens for echoes. Return time gives distance. Echo strength contributes to reflectivity, expressed in dBZ. Particle size, number and phase all affect the signal."
  ],
  [
    "Read the product and legend",
    "Reflectivity in dBZ, rain rate in mm/h and accumulated rainfall in mm describe different quantities. A gauge measures water that actually reaches one point. Radar covers more area but estimates rainfall indirectly."
  ],
  [
    "Track the same feature",
    "Compare two frames using the same legend and time zone. A stronger echo in the same place suggests a change in intensity or particle properties. A displaced centre indicates movement. Divide displacement by elapsed time to estimate speed."
  ],
  [
    "Why ground and radar can disagree",
    "The lowest radar beam samples higher above the surface at greater distance. It can miss shallow rain or see precipitation that evaporates on the way down. Match the radar time and beam height with the gauge location."
  ]
],
[
  "Convert motion to speed",
  "The echo moved 15 km east in 20 minutes. Estimate its speed. Will station B definitely get rain?",
  "About 45 km/h east. The band could weaken, shift or evaporate before reaching the ground."
],
[
  [
    "45 dBZ directly describes what?",
    "Radar reflectivity",
    [
      "Rain depth",
      "Wind speed",
      "Cloud top temperature"
    ],
    "dBZ expresses reflectivity."
  ],
  [
    "An echo moves 10 km east in 15 minutes. What is its speed?",
    "About 40 km/h east",
    [
      "10 km/h west",
      "15 km/h east",
      "150 km/h east"
    ],
    "Fifteen minutes is one quarter of an hour."
  ],
  [
    "A and B have equal dBZ. Must surface totals match?",
    "No; particles and air below the beam can differ",
    [
      "Yes in every case",
      "Yes if the map uses orange",
      "No because radar never detects rain"
    ],
    "Equal reflectivity does not guarantee equal rainfall."
  ],
  [
    "B is dry despite an echo. What should you align first?",
    "Time, location and beam height",
    [
      "Map colours",
      "Only station names",
      "Just the daily maximum"
    ],
    "Check whether the instruments sampled the same event."
  ],
  [
    "Why might a distant low-angle scan miss shallow rain?",
    "The beam passes higher above the surface",
    [
      "The beam always bends into the ground",
      "Gauges block the signal",
      "Rain reflects only at noon"
    ],
    "The beam can overshoot shallow precipitation."
  ],
  [
    "An orange echo strengthens without moving. What distinction matters?",
    "Echo change versus movement",
    [
      "Time zone versus wind direction",
      "Gauge depth versus altitude only",
      "Colour always indicates speed"
    ],
    "Intensity and displacement are separate observations."
  ],
  [
    "Can mm/h and a three-hour total in mm be compared directly?",
    "Separate rate from accumulated depth",
    [
      "Yes; units are identical",
      "Only colours matter",
      "The larger number always means heavier rain now"
    ],
    "A rate needs a time interval to estimate accumulation."
  ],
  [
    "Which report separates observation and inference?",
    "The echo moved east; check the gauge for surface rain at B",
    [
      "B is already flooded",
      "The echo guarantees rain at B",
      "B must stay dry"
    ],
    "Radar tracks an echo; a gauge checks the surface."
  ]
]);

addStudy("met-101-satellite",
[
  "Compare visible and infrared imagery and check precipitation independently."
],
[
  [
    "Know the signal",
    "Visible cameras measure reflected sunlight. Infrared sensors detect emitted radiation and can estimate a brightness temperature. They work without sunlight."
  ],
  [
    "Read the legend first",
    "A colour-enhanced infrared product can assign bright colours to cold temperatures. Check the scale before comparing panels, especially when switching channels."
  ],
  [
    "Separate snow from cloud",
    "Snow and clouds can both look bright in visible images. Compare successive frames and terrain. Snow tends to stay tied to the ground, while clouds can move or change shape."
  ],
  [
    "Cold tops and surface rain",
    "A very cold cloud top can indicate high cloud in the troposphere. Thin high cloud and a rain-producing storm can both have cold tops. Check radar for precipitation aloft and gauges for what reached the ground."
  ]
],
[
  "Combine three observations",
  "Locate the bright cloud and snow-covered mountain. Which imagery works at night, and how would you check surface rain?",
  "Track the cloud with infrared; check radar and surface gauges for precipitation."
],
[
  [
    "What signal does visible imagery mainly use?",
    "Reflected sunlight",
    [
      "Radar echoes",
      "Air pressure",
      "Emitted sound"
    ],
    "Ordinary visible imagery needs illumination."
  ],
  [
    "What can follow the cloud overnight?",
    "Infrared imagery",
    [
      "Ordinary visible imagery",
      "A sea-level isobar",
      "A single daily gauge total"
    ],
    "Infrared detects emitted radiation."
  ],
  [
    "How do you know what red means in an infrared image?",
    "Read the temperature legend",
    [
      "Red always means rain",
      "Red always means warm ground",
      "Count the cloud pixels"
    ],
    "Colour assignments depend on the product."
  ],
  [
    "Why can bright visible areas be ambiguous?",
    "Snow also reflects sunlight",
    [
      "Only rain reflects light",
      "Dark pixels always show snow",
      "Clouds emit station pressure"
    ],
    "Both snow and clouds can look bright."
  ],
  [
    "A displays −45°C and B −5°C. What do you know directly?",
    "A displays a lower temperature",
    [
      "A definitely has more surface rain",
      "B is farther away",
      "A has a higher pressure"
    ],
    "The legend supports a temperature comparison."
  ],
  [
    "A cloud changes colour between images. What should you check first?",
    "Channel, legend and location match",
    [
      "Only the image filename",
      "The station has more rain",
      "The surface must have warmed"
    ],
    "Compare equivalent measurements before inferring a change."
  ],
  [
    "What most directly confirms surface accumulation?",
    "A gauge at the same location and time",
    [
      "The coldest cloud top",
      "A pressure contour",
      "A daytime cloud photograph"
    ],
    "A gauge measures precipitation that reaches the ground."
  ],
  [
    "How can you tell bright snow from cloud?",
    "Compare movement over time, terrain and other channels",
    [
      "Assume everything white is cloud",
      "Use only one pixel",
      "Treat every bright area as falling snow"
    ],
    "Terrain and motion provide independent clues."
  ]
]);

addStudy("met-101-models",
[
  "Explain model initialization and compare ensemble spread with forecast accuracy."
],
[
  [
    "Start with an estimated atmosphere",
    "Data assimilation combines observations with a short prior forecast to estimate the initial state. A model calculates its evolution on a grid and approximates processes smaller than that grid."
  ],
  [
    "Run multiple plausible versions",
    "An ensemble varies initial conditions or aspects of the model. Compare members at the same location, variable and valid time to see how outcomes diverge."
  ],
  [
    "Read beyond the mean",
    "Members at 13–17°C and members at 9–21°C can share a mean of 15°C. The second ensemble spans a wider range. Forecasts clustered near 13:00 and 19:00 may average to a time that no member predicts."
  ],
  [
    "Agreement and accuracy",
    "A tight ensemble can still share a bias or miss a local process. Compare with observations over many cases. A raw proportion of wet members is one input to a calibrated probability forecast."
  ]
],
[
  "Report a split forecast",
  "Members predict rain at 13:00, 13:00 and 19:00. What does reporting only the mean hide?",
  "The mean is 15:00, but no member predicts that time. Two predict early afternoon and one predicts evening."
],
[
  [
    "How is the initial state estimated?",
    "Combine observations with prior model information",
    [
      "Use only yesterday's high",
      "Start with identical weather everywhere",
      "Use only future observations"
    ],
    "Assimilation combines available evidence."
  ],
  [
    "How is an ensemble built?",
    "Run multiple versions with varied starts or model settings",
    [
      "Repeat exactly the same run",
      "Average the observations without modeling",
      "Keep just the warmest run"
    ],
    "Variation samples plausible outcomes."
  ],
  [
    "What is the range from 9°C to 21°C?",
    "12°C",
    [
      "9°C",
      "15°C",
      "30°C"
    ],
    "Subtract the minimum from the maximum."
  ],
  [
    "Both sets have the same mean. Their ranges are 4°C and 12°C. What differs?",
    "The second has wider spread",
    [
      "The first has wider spread",
      "Their forecasts are identical",
      "The second has a higher mean"
    ],
    "The spread describes variation between members."
  ],
  [
    "What does a 15:00 mean hide when members predict 13:00, 13:00 and 19:00?",
    "Members split between 13:00 and 19:00",
    [
      "Every member predicts 15:00",
      "Rain is guaranteed",
      "No member predicts rain"
    ],
    "The mean hides the two possible windows."
  ],
  [
    "What do closely agreeing members establish?",
    "They can agree and still share an error",
    [
      "The forecast is guaranteed",
      "The observations are wrong",
      "Their mean is always unbiased"
    ],
    "Agreement does not establish accuracy."
  ],
  [
    "What must match when comparing ensemble spread?",
    "Location, variable and valid time",
    [
      "Line colour only",
      "Publication date only",
      "Number of map labels"
    ],
    "Compare members forecasting the same quantity."
  ],
  [
    "Three of five members show rain. Is the official chance necessarily 60%?",
    "No; the member ratio is evidence and may be calibrated",
    [
      "Yes by definition",
      "Always 100%",
      "Always 40%"
    ],
    "Official probabilities can incorporate calibration or other information."
  ]
]);

addStudy("met-101-probability",
[
  "Read probability with its location, valid time and threshold."
],
[
  [
    "Define the event",
    "A forecast probability refers to an event at a place and over a period. In the NWS example here, measurable precipitation is at least 0.01 inch, about 0.25 mm."
  ],
  [
    "Separate chance, amount and duration",
    "A 70% chance indicates a higher likelihood of meeting the threshold than 40% for a comparable event. It does not state how hard or how long it will rain. Use expected amounts and timing products for those questions."
  ],
  [
    "Combining windows",
    "Two forecasts of 40% can refer to overlapping outcomes, such as rain in both windows. Without knowing how the outcomes are related, you cannot add the probabilities. If independent, multiply the chances of neither event and subtract from one."
  ],
  [
    "Check calibration across many cases",
    "One rainy outcome is compatible with a 40% forecast. Across many similar 40% forecasts, check how often the threshold was actually met."
  ]
],
[
  "Compare a textbook assumption with a real forecast",
  "Two periods each have a 40% chance. Compute the probability of at least one event if independent. What can you infer without that assumption?",
  "1−0.6² = 64% under independence. Without the joint information, neither 64% nor 80% is established."
],
[
  [
    "What does 40% for A from 14:00 to 18:00 mean?",
    "Chance at A of meeting the precipitation threshold during that period",
    [
      "Rain for 40% of the hours",
      "40 mm of rain",
      "Rain over 40% of every neighbourhood"
    ],
    "Read the location, event and period together."
  ],
  [
    "What is 0.01 inch in this NWS example?",
    "The minimum measurable precipitation threshold",
    [
      "The forecast total",
      "The expected hourly rate",
      "The minimum radar height"
    ],
    "It defines the event being forecast."
  ],
  [
    "B is 70% and A is 40% for comparable events. What follows?",
    "B is more likely to meet the threshold",
    [
      "B must get more water",
      "A is definitely dry",
      "B gets rain longer"
    ],
    "Chance does not specify amount or duration."
  ],
  [
    "Why can't you simply add two 40% chances?",
    "Rain can occur during both windows",
    [
      "Probabilities are never numbers",
      "Each period always starts dry",
      "Both are mutually exclusive by definition"
    ],
    "Adding without subtracting overlap can double-count."
  ],
  [
    "If the two 40% events are independent, what is the chance of either or both?",
    "64%",
    [
      "16%",
      "40%",
      "80%"
    ],
    "Subtract the chance of neither, 0.6 × 0.6, from 1."
  ],
  [
    "Which product answers how much rain might fall?",
    "Expected totals or chances of exceeding amount thresholds",
    [
      "Only a yes/no rain chance",
      "Only the sunrise time",
      "Only a station name"
    ],
    "Use a product that quantifies precipitation depth."
  ],
  [
    "One 40% forecast is followed by rain. How should you evaluate it?",
    "One event cannot establish calibration",
    [
      "The forecast was necessarily wrong",
      "It was necessarily perfect",
      "Change 40% to 100% for future forecasts"
    ],
    "Both rain and no rain are possible at 40%."
  ],
  [
    "Eight of 20 comparable 40% forecasts verified. What was the observed rate?",
    "40%",
    [
      "8%",
      "20%",
      "60%"
    ],
    "8 ÷ 20 = 0.40."
  ]
]);
