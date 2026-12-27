'use strict';

const cloudParticleLessons = [];
const cityWeatherLessons = [];

addPracticeLesson(cloudParticleLessons,
"warm-rain",
"From Cloud Droplets to Raindrops",
"Explain collision and coalescence and why a cloud may produce no surface rain.",
"Explore: From Cloud Droplets to Raindrops",
[
  [
    "Similar small droplets",
    "Small differences in fall speed make collisions less frequent.",
    [
      "Scenario",
      "Similar cloud droplets"
    ],
    [
      "Fall speed difference",
      "Small"
    ],
    [
      "Main process",
      "Few collisions"
    ]
  ],
  [
    "Larger drops overtake",
    "Drops of different speeds collide and can merge.",
    [
      "Scenario",
      "Large drops overtake"
    ],
    [
      "Fall speed difference",
      "Increases"
    ],
    [
      "Main process",
      "Collision and coalescence"
    ]
  ],
  [
    "Below cloud base",
    "Falling drops enter dry air and may shrink or disappear.",
    [
      "Scenario",
      "Falling below cloud base"
    ],
    [
      "Air below cloud",
      "Dry"
    ],
    [
      "Surface precipitation",
      "May weaken or disappear"
    ]
  ]
],
"Simplified stages of collision and coalescence, followed by possible evaporation below cloud.",
[
  [
    "NOAA · Precipitation particle growth",
    "https://www.noaa.gov/jetstream/atmosphere/precipitation"
  ]
],
[
  [
    "Cloud droplets start small",
    "Tiny cloud droplets fall slowly relative to the air. Many visible clouds contain droplets without producing rain at the ground."
  ],
  [
    "Collisions need relative motion",
    "Larger drops can fall faster than smaller ones and overtake them. When droplets collide and merge, coalescence builds larger drops. Doubling a spherical drop's diameter multiplies its volume by eight."
  ],
  [
    "Follow the drop below cloud base",
    "Rain that falls out of a cloud can evaporate in dry air. An elevated radar beam may see precipitation even if a surface gauge remains dry."
  ],
  [
    "Match observations",
    "Compare radar and gauge location, time and sampling height. Temperature and dew point below the beam help test the evaporation explanation."
  ]
],
[
  "Explain collision and coalescence and why a cloud may produce no surface rain.",
  "Radar shows a falling shaft, but the gauge is dry. What additional data would support evaporation?",
  "A dry layer beneath the beam, indicated by a large temperature–dew point spread, after matching location and time."
],
[
  [
    "Why do tiny cloud droplets fall slowly?",
    "They are small",
    [
      "They are all hailstones",
      "Rain pushes them upward",
      "They have no mass"
    ],
    "Small droplets have low terminal fall speeds."
  ],
  [
    "Which pair is especially likely to collide while falling?",
    "A faster large drop and a slower small drop",
    [
      "Identical drops moving at the same speed",
      "Two drops in different storms",
      "Two drops that never cross paths"
    ],
    "A fall-speed difference lets one overtake the other."
  ],
  [
    "What is merging after a droplet collision called?",
    "Coalescence",
    [
      "Sublimation",
      "Deposition",
      "Refraction"
    ],
    "Coalescence combines liquid drops."
  ],
  [
    "What happens to volume if a spherical drop's diameter doubles?",
    "It becomes eight times larger",
    [
      "It doubles",
      "It quadruples",
      "It stays the same"
    ],
    "Volume is proportional to diameter cubed."
  ],
  [
    "Why could radar show rain above a dry gauge?",
    "Drops can evaporate in a dry layer before reaching the ground",
    [
      "Radar directly measured the gauge",
      "All droplets necessarily froze at the surface",
      "The ground must have measured more rain than the cloud"
    ],
    "Precipitation aloft is not proof of surface accumulation."
  ],
  [
    "What observation tests evaporation below radar height?",
    "A temperature and dew point profile beneath the beam",
    [
      "Only the station name",
      "Only the wind direction above cloud top",
      "Only a monthly total"
    ],
    "The profile provides evidence of dry air below the echo."
  ],
  [
    "How can rain grow in a warm cloud?",
    "Liquid droplets collide and coalesce",
    [
      "Only solid hail can grow",
      "Only snow crystals can form raindrops",
      "All small droplets immediately reach the ground"
    ],
    "Liquid growth can occur without an ice phase."
  ],
  [
    "What should you compare before interpreting different radar and gauge results?",
    "Location, time and measurement height",
    [
      "Only map legends",
      "Only rounded daily totals",
      "Only radar colour"
    ],
    "Check whether the instruments sampled the same event."
  ]
], true);

addPracticeLesson(cloudParticleLessons,
"ice-growth",
"Snow Crystals and Mixed-Phase Clouds",
"Distinguish deposition, aggregation and melting in mixed-phase clouds.",
"Explore: Snow Crystals and Mixed-Phase Clouds",
[
  [
    "Supercooled liquid",
    "Liquid droplets can be present in the −8°C cloud.",
    [
      "Cloud temperature",
      "−8°C"
    ],
    [
      "Cloud particles",
      "Liquid present"
    ],
    [
      "Key process",
      "Supercooling"
    ]
  ],
  [
    "Liquid and ice coexist",
    "Water vapor deposits onto ice crystals.",
    [
      "Coexisting phases",
      "Droplets and ice"
    ],
    [
      "Growth pathway",
      "Vapor → ice"
    ],
    [
      "Key process",
      "Deposition"
    ]
  ],
  [
    "Falling snow crystals",
    "A warm layer can melt the crystals before they reach the surface.",
    [
      "In cloud",
      "Snow crystals"
    ],
    [
      "Fall path",
      "Through a warm layer"
    ],
    [
      "Surface",
      "Rain possible"
    ]
  ]
],
"Illustrative mixed-phase cloud and fall path. Particle phase can change before reaching the surface.",
[
  [
    "NOAA · Precipitation particle growth",
    "https://www.noaa.gov/jetstream/atmosphere/precipitation"
  ]
],
[
  [
    "Liquid below freezing",
    "Supercooled droplets remain liquid below 0°C. A mixed-phase cloud contains both liquid water and ice, so a subfreezing reading alone cannot identify particle phase."
  ],
  [
    "Water vapor feeds ice",
    "Water vapor can deposit directly onto ice crystals. In mixed-phase conditions, ice can grow at the expense of nearby liquid water under suitable conditions."
  ],
  [
    "Ice crystals can join",
    "Crystals that collide and stick undergo aggregation and can form larger snowflakes. This is different from deposition, which adds vapor directly to a crystal."
  ],
  [
    "Follow the fall path",
    "Ice formed aloft can melt on the way down if it passes through a sufficiently warm layer. Use the temperature profile and observations of cloud particles and moisture to assess the outcome."
  ]
],
[
  "Distinguish deposition, aggregation and melting in mixed-phase clouds.",
  "Snow crystals grow in a cloud at −8°C, then fall through a deep above-freezing layer. What could reach the ground?",
  "The crystals can melt and arrive as rain if they do not refreeze below."
],
[
  [
    "What are liquid droplets below 0°C called?",
    "Supercooled droplets",
    [
      "Hail by definition",
      "Water vapor",
      "Ice pellets"
    ],
    "Their temperature is below freezing while their phase is liquid."
  ],
  [
    "What does mixed phase mean in a cloud?",
    "Liquid droplets and ice coexist",
    [
      "Only vapor occurs",
      "All particles are identical",
      "Air has no moisture"
    ],
    "Both condensed phases can exist together."
  ],
  [
    "What is vapor changing directly into ice called?",
    "Deposition",
    [
      "Melting",
      "Coalescence",
      "Evaporation"
    ],
    "Deposition skips the liquid phase."
  ],
  [
    "What is it called when two ice crystals stick together?",
    "Aggregation",
    [
      "Deposition",
      "Melting",
      "Boiling"
    ],
    "Aggregation joins existing ice particles."
  ],
  [
    "Which particles directly gain mass by vapor deposition in this example?",
    "Ice particles",
    [
      "Only liquid droplets",
      "Dry air molecules",
      "Cloud-free air"
    ],
    "Vapor deposits onto the ice surface."
  ],
  [
    "What can happen in a sufficiently deep warm layer?",
    "Falling snow can melt into rain",
    [
      "All ice grows larger",
      "Melting is impossible",
      "Rain always freezes there"
    ],
    "Ice can melt when exposed to warmth for long enough."
  ],
  [
    "Which data help predict what reaches the ground?",
    "Temperature profile from cloud to surface",
    [
      "Only cloud-top temperature",
      "Only a station name",
      "Only the time of sunrise"
    ],
    "Particles can change phase below the cloud."
  ],
  [
    "How can you assess a mixed-phase cloud?",
    "Compare temperature with particle and moisture observations",
    [
      "Infer all droplets froze from one temperature",
      "Ignore observed particles",
      "Use only sea-level pressure"
    ],
    "Temperature alone cannot identify all cloud phases."
  ]
], true);

addPracticeLesson(cloudParticleLessons,
"hail-growth",
"How Hail Grows",
"Connect updrafts, supercooled water and hail growth.",
"Explore: How Hail Grows",
[
  [
    "Ice embryo",
    "An ice seed is present in the below-freezing cloud.",
    [
      "Stage",
      "Ice embryo"
    ],
    [
      "Location",
      "Subfreezing cloud"
    ],
    [
      "Materials",
      "Ice and supercooled water"
    ]
  ],
  [
    "Growth",
    "Supercooled droplets collide with ice and freeze onto it.",
    [
      "Stage",
      "Growth"
    ],
    [
      "Layer",
      "Supercooled water present"
    ],
    [
      "Growth",
      "Freezing on contact"
    ]
  ],
  [
    "Fall",
    "The stone leaves the growth region and may partly melt in warmer air.",
    [
      "Stage",
      "Fall"
    ],
    [
      "Path",
      "Warm lower layer"
    ],
    [
      "Surface",
      "Partial melting possible"
    ]
  ]
],
"Simplified hail growth path. Real trajectories and residence times vary.",
[
  [
    "NOAA · Hail",
    "https://www.noaa.gov/jetstream/hail"
  ]
],
[
  [
    "Start with an ice embryo",
    "An ice particle can serve as a seed. It grows when supercooled droplets strike and freeze on it, a process called riming."
  ],
  [
    "Stay in a growth region",
    "An updraft can keep an embryo in a cloud region rich in supercooled water. Growth depends on water supply and residence time, which vary from particle to particle."
  ],
  [
    "Fall and possibly melt",
    "Hail falls when it leaves the supporting updraft or the flow cannot support it. It can melt partly or completely in warm air. Ice pellets instead form when falling liquid refreezes before landing."
  ],
  [
    "Interpret layers cautiously",
    "Layers can indicate changes in growth conditions but do not count how many trips the stone made. Compare radar signatures with surface reports matched in place and time."
  ]
],
[
  "Connect updrafts, supercooled water and hail growth.",
  "Hail falls from a thunderstorm while ice pellets fall through a winter temperature profile. How did the two grow?",
  "Hail grew inside the cloud by accretion of supercooled droplets. Ice pellets formed as previously melted precipitation refroze while falling."
],
[
  [
    "What provides material for hail growth?",
    "Supercooled droplets that freeze onto ice",
    [
      "Only dry air",
      "Warm ground water directly",
      "Only solar radiation"
    ],
    "Riming adds liquid water that freezes on contact."
  ],
  [
    "How can a strong updraft help hail grow?",
    "It can extend residence time in a growth region",
    [
      "It always pushes hail to the ground",
      "It removes all cloud water",
      "It guarantees equal size for every stone"
    ],
    "More time in supercooled liquid can allow more accretion."
  ],
  [
    "When can hail fall out?",
    "When the updraft no longer supports it or it leaves the region",
    [
      "Only after the storm disappears",
      "Only when all droplets evaporate",
      "Never while it is still ice"
    ],
    "The particle can fall after losing support."
  ],
  [
    "How do hail and ice pellets differ?",
    "Hail grows in a storm cloud; ice pellets can form by refreezing during descent",
    [
      "Both must form on the ground",
      "Ice pellets only grow in the eyewall",
      "They differ only in name"
    ],
    "Their growth pathways differ."
  ],
  [
    "What can a warm layer below the cloud do?",
    "Melt some or all of a hailstone",
    [
      "Guarantee no melting",
      "Always grow the hailstone",
      "Prevent any hail from falling"
    ],
    "Enough warmth and time can melt ice."
  ],
  [
    "What can layers inside hail tell you?",
    "Growth conditions varied, but layers do not count trips directly",
    [
      "They give an exact count of trips",
      "They identify the exact radar scan",
      "They prove every particle took one path"
    ],
    "Different conditions can create layers without a unique trajectory."
  ],
  [
    "What helps confirm hail suggested by radar?",
    "Other radar data and surface reports from the same time and location",
    [
      "An unrelated temperature graph",
      "Next week's forecast",
      "Radar colour alone"
    ],
    "Independent observations can confirm what reached the ground."
  ],
  [
    "Why can stones from the same storm have different sizes?",
    "They encounter different amounts of supercooled water and spend different times growing",
    [
      "All have the same exposure by definition",
      "Size depends only on ground elevation",
      "Size depends only on the reporting unit"
    ],
    "The trajectory affects how much ice accumulates."
  ]
], true);

addPracticeLesson(cityWeatherLessons,
"surface-air-heat",
"Surface Temperature vs Air Temperature",
"Distinguish satellite surface readings from shielded air measurements.",
"Explore: Surface Temperature vs Air Temperature",
[
  [
    "Sunlit pavement",
    "Surface 49°C; air 30°C.",
    [
      "Surface temperature",
      "49°C"
    ],
    [
      "Air temperature",
      "30°C"
    ],
    [
      "Location",
      "Sunlit pavement"
    ]
  ],
  [
    "Tree shade",
    "Surface 28°C; air 27°C.",
    [
      "Surface temperature",
      "28°C"
    ],
    [
      "Air temperature",
      "27°C"
    ],
    [
      "Location",
      "Tree shade"
    ]
  ],
  [
    "Two instruments",
    "Satellite estimates surface temperature; the shielded sensor measures air.",
    [
      "Satellite map",
      "Surface temperature"
    ],
    [
      "Ground sensor",
      "Shielded air reading"
    ],
    [
      "Same units",
      "Different targets"
    ]
  ]
],
"Illustrative paired surface and air temperatures. Check what each instrument samples.",
[
  [
    "EPA · Urban heat islands",
    "https://www.epa.gov/heatislands/what-are-heat-islands"
  ],
  [
    "NWS · Station siting",
    "https://www.weather.gov/box/coop"
  ]
],
[
  [
    "Two temperatures in one place",
    "A satellite estimates the temperature of the surfaces in its view. A shielded, ventilated sensor measures nearby air at its height. Both use °C but describe different objects."
  ],
  [
    "Why the values differ",
    "Sunlit asphalt can absorb energy and become much hotter than the surrounding air. Air moves and mixes, while the surface absorbs and releases energy at its own rate."
  ],
  [
    "Consider the footprint and missing data",
    "A satellite pixel can contain mixed surface types. Cloud may obscure the surface and make a reading unavailable. An unavailable reading is missing, not 0°C."
  ],
  [
    "Compare the variable you want",
    "To compare the air temperature felt outside, match shielded sensors by height and time. Check the legend and variable on any paired satellite view."
  ]
],
[
  "Distinguish satellite surface readings from shielded air measurements.",
  "Asphalt is 49°C while the shielded air is 30°C. Why can both be right?",
  "The asphalt and the air are different objects with different energy exchanges. The surface can be 19°C hotter than the air."
],
[
  [
    "What temperature does the satellite product estimate?",
    "The land surface temperature",
    [
      "The air inside the shield",
      "The temperature of all air below the cloud",
      "The exact temperature of every person"
    ],
    "Its target is the surface the sensor sees."
  ],
  [
    "How much hotter is 49°C pavement than a 28°C shaded surface?",
    "21°C",
    [
      "19°C",
      "3°C",
      "77°C"
    ],
    "49 − 28 = 21°C."
  ],
  [
    "What is the difference between 30°C air and 27°C air?",
    "3°C",
    [
      "21°C",
      "19°C",
      "57°C"
    ],
    "Compare the two readings of the same variable."
  ],
  [
    "Why can surface and air temperatures differ?",
    "Air moves and mixes while surfaces absorb and emit energy",
    [
      "They always match in daylight",
      "They measure the same physical object",
      "A shield changes the unit"
    ],
    "The materials respond differently to energy exchange."
  ],
  [
    "Why can a satellite pixel be difficult to interpret?",
    "It may combine several surface types",
    [
      "It represents every surface separately",
      "A pixel always equals an air thermometer",
      "It has no area"
    ],
    "The footprint can include roofs, pavement and vegetation."
  ],
  [
    "A cloud blocks the satellite surface reading. What should you do?",
    "Mark it missing and look for another time or source",
    [
      "Record the surface as 0°C",
      "Use the cloud temperature as the surface reading",
      "Assume the prior value is exact"
    ],
    "Missing data do not imply zero or a particular temperature."
  ],
  [
    "What best checks the urban–suburban air difference?",
    "Air temperatures measured at the same time and height",
    [
      "A daytime surface pixel and a nighttime air reading",
      "Only one pavement temperature",
      "One station's daily maximum"
    ],
    "Match the measured variable and time."
  ],
  [
    "What should you check before comparing two temperature displays?",
    "Each legend and measured variable",
    [
      "Only the colours",
      "Only the last digit",
      "Only the station name"
    ],
    "A shared unit does not make the measurements equivalent."
  ]
], true);

addPracticeLesson(cityWeatherLessons,
"urban-night",
"Why Cities Can Stay Warmer After Sunset",
"Compare cooling rates and city–suburb temperature differences.",
"Explore: Why Cities Can Stay Warmer After Sunset",
[
  [
    "18:00",
    "City 31°C and suburb 29°C: city warmer by 2°C.",
    [
      "Time",
      "18:00"
    ],
    [
      "City air",
      "31°C"
    ],
    [
      "Suburban air",
      "29°C"
    ]
  ],
  [
    "22:00",
    "City 28°C and suburb 23°C: city warmer by 5°C.",
    [
      "Time",
      "22:00"
    ],
    [
      "City air",
      "28°C"
    ],
    [
      "Suburban air",
      "23°C"
    ]
  ],
  [
    "02:00",
    "City 25°C and suburb 23°C: city warmer by 2°C.",
    [
      "Time",
      "02:00"
    ],
    [
      "City air",
      "25°C"
    ],
    [
      "Suburban air",
      "23°C"
    ]
  ]
],
"Illustrative paired air-temperature records, compared at matching hours.",
[
  [
    "EPA · Urban heat islands",
    "https://www.epa.gov/heatislands/what-are-heat-islands"
  ]
],
[
  [
    "Read each time series",
    "City air cools from 31°C at 18:00 to 28°C at 22:00. Suburban air cools from 29°C to 23°C. Both sites cool but the suburb cools faster."
  ],
  [
    "Calculate the contrast at matching hours",
    "The city minus suburb difference is 2°C at 18:00, 5°C at 22:00 and 2°C at 02:00. A growing contrast does not require the city to warm."
  ],
  [
    "Mechanisms after sunset",
    "Buildings and pavement can release heat stored during the day. Urban geometry changes exposure to the sky and how air mixes. Wind and clouds also affect overnight cooling."
  ],
  [
    "Compare repeated nights",
    "Use the same pair and hours across clear and cloudy or calm and windy nights. Match elevation and exposure before attributing differences to urban form."
  ]
],
[
  "Compare cooling rates and city–suburb temperature differences.",
  "From 18:00 to 22:00 city air cools 3°C and suburban air cools 6°C. Why does the urban heat island strengthen?",
  "The suburb cools three degrees more than the city, widening the temperature gap from 2°C to 5°C."
],
[
  [
    "How much did city air cool from 18:00 to 22:00?",
    "3°C",
    [
      "6°C",
      "2°C",
      "5°C"
    ],
    "31 − 28 = 3°C."
  ],
  [
    "How much did suburban air cool in the same period?",
    "6°C",
    [
      "3°C",
      "5°C",
      "2°C"
    ],
    "29 − 23 = 6°C."
  ],
  [
    "What is the city–suburb difference at 22:00?",
    "5°C",
    [
      "3°C",
      "2°C",
      "6°C"
    ],
    "28 − 23 = 5°C."
  ],
  [
    "Can the gap widen while both sites cool?",
    "Yes, if the suburb cools more",
    [
      "No, the city must warm",
      "Only if both sites cool equally",
      "Only if temperatures are below freezing"
    ],
    "A difference depends on both changes."
  ],
  [
    "What happened to the gap from 22:00 to 02:00?",
    "It narrowed from 5°C to 2°C",
    [
      "It widened to 7°C",
      "It stayed 5°C",
      "It vanished at 02:00"
    ],
    "The same-hour contrast shrank by 3°C."
  ],
  [
    "What can help keep city air warmer at night?",
    "Stored heat release and urban geometry",
    [
      "The disappearance of all surface heat",
      "All city wind stopping forever",
      "Suburban elevation never varying"
    ],
    "Materials and building layout affect nighttime energy exchange."
  ],
  [
    "How can you study the role of clouds and wind?",
    "Match weather and temperature contrasts for the same site pair and times",
    [
      "Use a new pair for every comparison",
      "Discard all windy nights without recording them",
      "Compare unrelated afternoons"
    ],
    "Matched cases make conditions more comparable."
  ],
  [
    "What can confound an urban–suburban comparison?",
    "Elevation and local airflow",
    [
      "The use of Celsius at both sites",
      "The same observation time",
      "The same type of radiation shield"
    ],
    "Terrain and wind can contribute to the measured contrast."
  ]
], true);

addPracticeLesson(cityWeatherLessons,
"city-heat-audit",
"Case Study: Measuring Neighbourhood Heat",
"Design matched observations and report only the contrast measured.",
"Explore: Case Study: Measuring Neighbourhood Heat",
[
  [
    "Unmatched comparison",
    "Park 25°C at noon; road 31°C at 16:00. Time and place both differ.",
    [
      "Park",
      "12:00 · 25°C"
    ],
    [
      "Road",
      "16:00 · 31°C"
    ],
    [
      "Comparison",
      "Different times"
    ]
  ],
  [
    "Matched comparison",
    "Park 27°C and road 30°C at 16:00, giving a 3°C difference.",
    [
      "Park",
      "16:00 · 27°C"
    ],
    [
      "Road",
      "16:00 · 30°C"
    ],
    [
      "Site difference",
      "3°C"
    ]
  ],
  [
    "Three matched days",
    "The paired differences of 3, 1 and 2°C average 2°C.",
    [
      "Day 1 / Day 2",
      "3°C / 1°C"
    ],
    [
      "Day 3",
      "2°C"
    ],
    [
      "Three-day mean",
      "2°C"
    ]
  ]
],
"Synthetic site measurements for testing the effect of a matched observation protocol.",
[
  [
    "EPA · Urban heat islands",
    "https://www.epa.gov/heatislands/what-are-heat-islands"
  ],
  [
    "NWS · Station siting",
    "https://www.weather.gov/box/coop"
  ]
],
[
  [
    "Find the confounding variable",
    "A park at noon and a road at 16:00 differ in time and place. Their raw difference does not isolate the location effect."
  ],
  [
    "Match the protocol",
    "Measure simultaneously with the same sensor height and shielding. Record shade, air movement and nearby surfaces. Set sensors side by side under the same conditions to check for instrument offsets."
  ],
  [
    "Keep paired results",
    "A park at 27°C and road at 30°C at 16:00 differ by +3°C for road minus park. Three paired differences of 3, 1 and 2°C average 2°C."
  ],
  [
    "State the inference narrowly",
    "Report the two locations and times sampled. Repeat with other sites and weather before making neighbourhood-wide claims. Keep the raw values and conditions with the mean."
  ]
],
[
  "Design matched observations and report only the contrast measured.",
  "Three days gave road-minus-park differences of 3, 1 and 2°C at 16:00. What can you report?",
  "These two sites averaged a 2°C contrast at 16:00 on the three sampled days."
],
[
  [
    "Why is a noon park reading hard to compare with a 16:00 road reading?",
    "Time and place both changed",
    [
      "They have the same time",
      "Both read the same temperature",
      "There is no site difference"
    ],
    "The effects of place and time cannot be separated by that comparison."
  ],
  [
    "Which comparison best isolates the location contrast?",
    "Same time, sensor height and shielding at both places",
    [
      "Different times and heights",
      "Different sensors with no checks",
      "A surface reading versus an air reading"
    ],
    "Matching the protocol reduces competing explanations."
  ],
  [
    "Road 30°C, park 27°C. Road minus park?",
    "+3°C",
    [
      "−3°C",
      "+27°C",
      "+57°C"
    ],
    "30 − 27 = +3°C."
  ],
  [
    "What is the mean of 3, 1 and 2°C?",
    "2°C",
    [
      "3°C",
      "1°C",
      "6°C"
    ],
    "The sum is six degrees across three pairs."
  ],
  [
    "How should two sensors be checked for offsets?",
    "Place them side by side and compare simultaneously",
    [
      "Compare their records from different days",
      "Put one in sun and one in shade",
      "Assume both are exact"
    ],
    "Matching their environment helps reveal an instrument difference."
  ],
  [
    "What helps generalize the result?",
    "Repeat at more sites and under more weather conditions",
    [
      "Use the same three numbers for the whole city",
      "Compare only the warmest hour",
      "Discard measurements that differ"
    ],
    "More varied observations test how widely the result applies."
  ],
  [
    "What is a defensible conclusion?",
    "The two sites averaged a 2°C difference at 16:00 over three days",
    [
      "All roads are always 2°C warmer",
      "Every park is cooler at all hours",
      "The entire city warmed by 2°C"
    ],
    "Keep the scope tied to the sampled sites and times."
  ],
  [
    "What belongs in the measurement log?",
    "Time, height, shielding, surroundings and original values",
    [
      "Only the mean",
      "Only the sensor brand",
      "Only the road name"
    ],
    "Raw values and conditions make the comparison interpretable."
  ]
], true);
