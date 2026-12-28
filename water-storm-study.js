'use strict';

const watershedLessons = [];
const severeStormLessons = [];

addPracticeLesson(watershedLessons,
"snow-water",
"Snow Depth and Water Equivalent",
"Calculate snow water equivalent and distinguish it from snow depth.",
"Explore: Snow Depth and Water Equivalent",
[
  [
    "Light snow",
    "30 cm at relative density 0.10 holds 30 mm SWE.",
    [
      "Snow depth",
      "30 cm"
    ],
    [
      "Relative density",
      "0.10"
    ],
    [
      "SWE",
      "30 mm"
    ]
  ],
  [
    "Denser snow",
    "30 cm at relative density 0.30 holds 90 mm SWE.",
    [
      "Snow depth",
      "30 cm"
    ],
    [
      "Relative density",
      "0.30"
    ],
    [
      "SWE",
      "90 mm"
    ]
  ],
  [
    "Shallower dense snow",
    "15 cm at relative density 0.60 also holds 90 mm SWE.",
    [
      "Snow depth",
      "15 cm"
    ],
    [
      "Relative density",
      "0.60"
    ],
    [
      "SWE",
      "90 mm"
    ]
  ]
],
"Illustrative snowpacks. SWE is liquid water depth over the same area.",
[
  [
    "USGS · Snow to streamflow",
    "https://water.usgs.gov/vizlab/snow-to-flow/"
  ]
],
[
  [
    "Two different depths",
    "Snow depth includes air between grains. Snow water equivalent (SWE) is the depth of liquid water the pack would yield over the same area if fully melted."
  ],
  [
    "Calculate SWE",
    "Multiply snow depth by snow density divided by water density. A 300 mm pack at a relative density of 0.10 contains 30 mm SWE. At 0.30 it contains 90 mm."
  ],
  [
    "What compaction changes",
    "A compacting pack can become shallower and denser without losing much water. A 150 mm pack at relative density 0.60 also holds 90 mm SWE."
  ],
  [
    "Scale up carefully",
    "Equal SWE over a larger area means more total water if the measurement represents that area. Wind and elevation redistribute snow, and not all meltwater reaches a stream immediately."
  ]
],
[
  "Calculate snow water equivalent and distinguish it from snow depth.",
  "Compare 30 cm at relative density 0.30 with 15 cm at 0.60.",
  "Both hold 90 mm SWE. Snow depth alone cannot tell them apart as water stores."
],
[
  [
    "What does SWE measure?",
    "Liquid water depth after melting the snow over the same area",
    [
      "Snow depth including air",
      "Snowfall rate",
      "Air temperature"
    ],
    "SWE reports the stored water as an equivalent depth."
  ],
  [
    "What is SWE for 30 cm of snow at relative density 0.10?",
    "30 mm",
    [
      "3 mm",
      "90 mm",
      "300 mm"
    ],
    "Convert 30 cm to 300 mm, then multiply by 0.10."
  ],
  [
    "What is SWE for 20 cm at relative density 0.30?",
    "60 mm",
    [
      "6 mm",
      "20 mm",
      "200 mm"
    ],
    "200 mm × 0.30 = 60 mm."
  ],
  [
    "Compare 30 cm at 0.30 with 15 cm at 0.60.",
    "Both hold 90 mm",
    [
      "The deeper pack always holds twice as much",
      "The shallower pack holds 15 mm",
      "Both hold 45 mm"
    ],
    "Depth and relative density both matter."
  ],
  [
    "What can compaction without water loss do?",
    "Reduce depth while keeping SWE similar",
    [
      "Double the water content",
      "Increase depth and reduce density",
      "Make SWE zero"
    ],
    "The same water mass occupies less snow volume."
  ],
  [
    "Two areas have the same representative SWE. Which holds more water?",
    "The larger area",
    [
      "The smaller area",
      "Both necessarily hold the same volume",
      "Area never matters"
    ],
    "Volume equals equivalent water depth times area."
  ],
  [
    "Does all meltwater immediately enter a stream?",
    "No, some can infiltrate or remain stored",
    [
      "Yes, regardless of the basin",
      "Only snow depth determines arrival",
      "None can enter the stream"
    ],
    "Runoff, infiltration and storage divide the meltwater."
  ],
  [
    "How should you estimate SWE across varied terrain?",
    "Sample elevations and wind exposures",
    [
      "Measure one drift only",
      "Use only the deepest point",
      "Assume the whole basin is identical"
    ],
    "Terrain and wind can redistribute the snowpack."
  ]
], true);

addPracticeLesson(watershedLessons,
"runoff-paths",
"Where Rain Goes After It Lands",
"Use a water budget to distinguish infiltration, storage and runoff.",
"Explore: Where Rain Goes After It Lands",
[
  [
    "Dry soil",
    "14 mm infiltrates, 3 mm is stored and 3 mm runs off quickly.",
    [
      "Infiltration",
      "14 mm"
    ],
    [
      "Storage",
      "3 mm"
    ],
    [
      "Fast runoff",
      "3 mm"
    ]
  ],
  [
    "Wet soil",
    "4 mm infiltrates, 3 mm is stored and 13 mm runs off quickly.",
    [
      "Infiltration",
      "4 mm"
    ],
    [
      "Storage",
      "3 mm"
    ],
    [
      "Fast runoff",
      "13 mm"
    ]
  ],
  [
    "Impervious surface",
    "0 mm infiltrates, 2 mm is stored and 18 mm runs off quickly.",
    [
      "Infiltration",
      "0 mm"
    ],
    [
      "Storage",
      "2 mm"
    ],
    [
      "Fast runoff",
      "18 mm"
    ]
  ]
],
"Illustrative water budgets for 20 mm of rain.",
[
  [
    "USGS · Snow to streamflow",
    "https://water.usgs.gov/vizlab/snow-to-flow/"
  ],
  [
    "USGS · Snowmelt runoff",
    "https://www.usgs.gov/water-science-school/science/snowmelt-runoff-and-water-cycle"
  ]
],
[
  [
    "Account for the incoming water",
    "In this simplified example, 20 mm of rain is split among infiltration, temporary storage and fast runoff. The terms need a common area and time window."
  ],
  [
    "Compare dry and wet ground",
    "Dry soil may have room to absorb more rain. Previously wet soil can leave less storage available, so more new water moves quickly over the surface."
  ],
  [
    "Rain rate also matters",
    "Even unsaturated soil can produce runoff when rainfall arrives faster than water infiltrates. Pavement can restrict infiltration and speed delivery to drains."
  ],
  [
    "Storage can delay water",
    "Water in soil or surface depressions may arrive later or stay in the watershed. If a budget does not add up, check missing terms and mismatched periods."
  ]
],
[
  "Use a water budget to distinguish infiltration, storage and runoff.",
  "Two surfaces receive 20 mm. One has 3 mm of fast runoff and the other 13 mm. How much more fast runoff entered the second pathway?",
  "10 mm more. The total input is the same but its partition differs."
],
[
  [
    "Of 20 mm, 4 infiltrates and 3 is stored. Fast runoff?",
    "13 mm",
    [
      "7 mm",
      "17 mm",
      "20 mm"
    ],
    "Subtract infiltration and storage from the input."
  ],
  [
    "Of 20 mm, 5 infiltrates and 3 is stored. Fast runoff?",
    "12 mm",
    [
      "8 mm",
      "15 mm",
      "17 mm"
    ],
    "20 − 5 − 3 = 12 mm."
  ],
  [
    "Why can already wet soil produce more runoff?",
    "Less additional water can infiltrate or be stored",
    [
      "It stops all rainfall",
      "It raises the rainfall gauge",
      "It guarantees no surface flow"
    ],
    "Limited remaining storage changes the partition."
  ],
  [
    "How can runoff occur before soil saturates?",
    "Rain can arrive faster than it infiltrates",
    [
      "Infiltration always exceeds rainfall",
      "All rain becomes vapor first",
      "Only snow can run off"
    ],
    "The surface cannot absorb water instantly."
  ],
  [
    "What can paving do under the same rainfall?",
    "Increase fast surface runoff",
    [
      "Guarantee higher infiltration",
      "Eliminate all drainage",
      "Change millimetres to metres"
    ],
    "Impervious surfaces reduce infiltration."
  ],
  [
    "What helps compare runoff between storms?",
    "Soil moisture before rain and the rainfall time pattern",
    [
      "Only the final daily temperature",
      "Only station names",
      "Only total rain with no timing"
    ],
    "Starting conditions and rain intensity both matter."
  ],
  [
    "What does temporary storage mean here?",
    "Water is delayed and may contribute to later streamflow",
    [
      "Water permanently disappears",
      "It has already left as fast runoff",
      "It always becomes evaporation at once"
    ],
    "Storage changes when water moves through the basin."
  ],
  [
    "The terms do not balance. What next?",
    "Check missing pathways and mismatched periods",
    [
      "Change the gauge total until they match",
      "Ignore all storage",
      "Assume runoff is zero"
    ],
    "Reconcile definitions and coverage first."
  ]
], true);

addPracticeLesson(watershedLessons,
"stream-rise",
"Case Study: Rainfall and Streamflow Timing",
"Read the timing and units of rainfall and a stream hydrograph.",
"Explore: Case Study: Rainfall and Streamflow Timing",
[
  [
    "12:00",
    "Rainfall 16 mm/h; discharge 25 m³/s.",
    [
      "Time",
      "12:00"
    ],
    [
      "Rainfall rate",
      "16 mm/h"
    ],
    [
      "Stream discharge",
      "25 m³/s"
    ]
  ],
  [
    "15:00",
    "Rainfall 3 mm/h; discharge 65 m³/s.",
    [
      "Time",
      "15:00"
    ],
    [
      "Rainfall rate",
      "3 mm/h"
    ],
    [
      "Stream discharge",
      "65 m³/s"
    ]
  ],
  [
    "18:00",
    "Rainfall zero; discharge still 40 m³/s.",
    [
      "Time",
      "18:00"
    ],
    [
      "Rainfall rate",
      "0 mm/h"
    ],
    [
      "Stream discharge",
      "40 m³/s"
    ]
  ]
],
"Fictional, sampled rainfall and discharge. Each panel uses its own units.",
[
  [
    "USGS · Snowmelt runoff",
    "https://www.usgs.gov/water-science-school/science/snowmelt-runoff-and-water-cycle"
  ],
  [
    "USGS · Snow to streamflow",
    "https://water.usgs.gov/vizlab/snow-to-flow/"
  ]
],
[
  [
    "Read both units",
    "Rainfall rate is in mm/h. Discharge in m³/s measures the volume passing a stream cross-section each second. Stage is water level and uses a different measurement."
  ],
  [
    "Find the peaks",
    "In the example, rainfall peaks at 12:00 among sampled times. Discharge peaks at 15:00. The three-hour separation is an estimated lag from the displayed samples."
  ],
  [
    "Why water arrives later",
    "Water travels from slopes and tributaries to the gauge. Discharge can rise after rainfall weakens. Basin size, soil wetness and where rain falls affect the lag."
  ],
  [
    "Avoid overprecision",
    "Finer records can locate the peaks more precisely. To infer water level from discharge, use the site's stage record or its stage–discharge relation."
  ]
],
[
  "Read the timing and units of rainfall and a stream hydrograph.",
  "Rainfall is strongest at 12:00 and discharge is highest at 15:00 in the supplied observations. What can you report?",
  "The sampled peaks are three hours apart. Higher-frequency observations may refine that estimate."
],
[
  [
    "What does m³/s measure on the graph?",
    "Discharge",
    [
      "Rainfall depth",
      "Water level",
      "Rainfall rate"
    ],
    "Discharge is volume per time."
  ],
  [
    "When is the highest sampled rainfall rate?",
    "12:00",
    [
      "15:00",
      "18:00",
      "Midnight"
    ],
    "16 mm/h is the highest shown."
  ],
  [
    "When is the highest sampled discharge?",
    "15:00",
    [
      "12:00",
      "18:00",
      "Midnight"
    ],
    "65 m³/s is the highest shown."
  ],
  [
    "What separates the sampled peaks?",
    "3 hours",
    [
      "1 hour",
      "6 hours",
      "12 hours"
    ],
    "15:00 minus 12:00 is three hours."
  ],
  [
    "Can discharge rise when rain has already eased?",
    "Yes, runoff may reach the channel later",
    [
      "No, both must peak together",
      "Only if the gauge is broken",
      "Only if the units change"
    ],
    "Travel time can delay the stream response."
  ],
  [
    "How can you refine the lag estimate?",
    "Use more frequent rainfall and discharge samples",
    [
      "Interpolate exact peaks without evidence",
      "Use only the daily rainfall total",
      "Ignore the stream record"
    ],
    "Finer sampling reduces uncertainty in timing."
  ],
  [
    "What should you check before applying the same lag elsewhere?",
    "Basin size, rain location and soil conditions",
    [
      "Only the time zone",
      "Only the station name",
      "Nothing, lag is universal"
    ],
    "Basin response depends on terrain and the event."
  ],
  [
    "What tells you the water level at the gauge?",
    "Stage observations or a site-specific stage–discharge relation",
    [
      "Discharge alone converted directly to metres",
      "Rainfall rate alone",
      "The cloud height"
    ],
    "Stage and discharge are different variables."
  ]
], true);

addPracticeLesson(severeStormLessons,
"lightning-thunder",
"The Delay Between Lightning and Thunder",
"Explain the flash-to-thunder delay and estimate distance from it.",
"Explore: The Delay Between Lightning and Thunder",
[
  [
    "Three-second delay",
    "0.34 km/s × 3 s ≈ 1.0 km.",
    [
      "Delay",
      "3 s"
    ],
    [
      "Sound speed",
      "0.34 km/s"
    ],
    [
      "Approximate distance",
      "1.0 km"
    ]
  ],
  [
    "Nine-second delay",
    "0.34 km/s × 9 s ≈ 3.1 km.",
    [
      "Delay",
      "9 s"
    ],
    [
      "Sound speed",
      "0.34 km/s"
    ],
    [
      "Approximate distance",
      "3.1 km"
    ]
  ],
  [
    "Flash without identifiable thunder",
    "No travel-time distance estimate is available.",
    [
      "Flash",
      "Observed"
    ],
    [
      "Sound",
      "Not heard"
    ],
    [
      "Distance",
      "No estimate available"
    ]
  ]
],
"Illustrative arrival times, using a sound speed of 0.34 km/s.",
[
  [
    "NOAA · The sound of thunder",
    "https://www.noaa.gov/jetstream/lightning/sound-of-thunder"
  ]
],
[
  [
    "One discharge, two arrival times",
    "The flash and thunder come from the same discharge. Light travels much faster than sound, so its travel time is negligible at these distances."
  ],
  [
    "How thunder forms",
    "The discharge heats the air rapidly. Expansion produces a pressure wave that reaches an observer as thunder."
  ],
  [
    "Estimate distance",
    "At roughly 0.34 km/s, three seconds corresponds to about 1 km and nine seconds to about 3.1 km. Multiply delay by sound speed."
  ],
  [
    "Know the limits",
    "Sound from different parts of the channel arrives at different times. Wind, temperature and terrain affect what is heard. Without an identifiable thunder arrival, the timing method gives no distance."
  ]
],
[
  "Explain the flash-to-thunder delay and estimate distance from it.",
  "A delay is 9 seconds. What is the approximate distance, and why is it approximate?",
  "About 3.1 km. Sound speed and which part of the discharge you heard can vary."
],
[
  [
    "Why is the flash seen first?",
    "Light travels much faster than sound",
    [
      "Thunder is always produced minutes later",
      "Light and sound travel equally fast",
      "Thunder comes from a different storm by definition"
    ],
    "Travel speeds account for the different arrival times."
  ],
  [
    "What produces thunder?",
    "Rapid heating and expansion create a pressure wave",
    [
      "Rain changes colour",
      "Cloud droplets reflect light",
      "The ground always shakes first"
    ],
    "The electrical discharge rapidly heats air around its path."
  ],
  [
    "What does a three-second delay suggest?",
    "About 1.0 km",
    [
      "About 3 km",
      "About 10 km",
      "About 0.1 km"
    ],
    "3 × 0.34 ≈ 1.0 km."
  ],
  [
    "What does a six-second delay suggest?",
    "About 2.0 km",
    [
      "About 6 km",
      "About 0.2 km",
      "About 10 km"
    ],
    "6 × 0.34 ≈ 2.0 km."
  ],
  [
    "Why can thunder rumble?",
    "Sound from different channel segments arrives at different times",
    [
      "Light slows down enough to echo",
      "The rainfall changes units",
      "Every flash has one point source"
    ],
    "The discharge extends over a path."
  ],
  [
    "How precise is the estimate?",
    "Approximate because sound propagation varies",
    [
      "Exact to the metre",
      "Independent of air conditions",
      "Always the distance to the ground strike"
    ],
    "The method identifies travel time from part of the channel."
  ],
  [
    "A flash is visible but no thunder can be identified. What follows?",
    "The delay method cannot estimate distance",
    [
      "The storm is exactly 1 km away",
      "The distance is zero",
      "No lightning occurred"
    ],
    "You need an identifiable time difference."
  ],
  [
    "Do two flash-to-thunder delays directly give storm speed?",
    "No; the sounds may originate from different channel segments",
    [
      "Yes; always divide the delays",
      "Yes, without storm direction",
      "Yes, the delay itself is speed"
    ],
    "The method does not track a fixed point on the storm."
  ]
], true);

addPracticeLesson(severeStormLessons,
"storm-outflow",
"Downdrafts and Gust Fronts",
"Identify the transition from descending air to surface outflow.",
"Explore: Downdrafts and Gust Fronts",
[
  [
    "Downdraft",
    "Cool air descends toward the surface.",
    [
      "Stage",
      "Downdraft"
    ],
    [
      "Main flow",
      "Cloud → ground"
    ],
    [
      "Possible observation",
      "Precipitation possible"
    ]
  ],
  [
    "Spreading outflow",
    "Air spreads outward and can produce strong surface gusts.",
    [
      "Stage",
      "Spreading out"
    ],
    [
      "Main flow",
      "Outward near surface"
    ],
    [
      "Possible observation",
      "Strong wind"
    ]
  ],
  [
    "Gust front",
    "The station records a wind shift and cools from 24°C to 18°C.",
    [
      "Stage",
      "Gust front"
    ],
    [
      "Local wind direction",
      "Shift"
    ],
    [
      "Local temperature",
      "24 → 18°C"
    ]
  ]
],
"Simplified transition from downdraft to surface outflow.",
[
  [
    "NOAA · Weather glossary",
    "https://www.noaa.gov/jetstream/appendix/weather-glossary-d"
  ]
],
[
  [
    "Air descends",
    "Evaporating rain can cool air below cloud base. Colder, denser air tends to sink; precipitation loading can also contribute to a downdraft."
  ],
  [
    "Air spreads on reaching the surface",
    "A concentrated downdraft can produce strong outward winds. Its spreading cold air has a leading edge called a gust front."
  ],
  [
    "Read the station sequence",
    "A gust front can arrive ahead of the main precipitation. Look for a wind shift, a short gust and cooling, such as 24°C to 18°C."
  ],
  [
    "Check whether the boundary moved",
    "A sequence of station observations and radar can show the edge moving. Compare wind direction around the feature before deciding how it spread."
  ]
],
[
  "Identify the transition from descending air to surface outflow.",
  "The wind shifts and temperature falls before rain starts. What is one explanation?",
  "Cool outflow reached the station before the main precipitation. Check nearby stations and radar for supporting evidence."
],
[
  [
    "What can evaporation of rain do to nearby air?",
    "Cool it",
    [
      "Warm it",
      "Change wind units",
      "Remove gravity"
    ],
    "Evaporation draws energy from the air."
  ],
  [
    "What does descending air do after reaching the ground?",
    "Spreads outward",
    [
      "Continues underground",
      "Always vanishes",
      "Moves only upward"
    ],
    "The surface redirects the descending flow."
  ],
  [
    "Which combination supports gust-front passage?",
    "Wind shift, cooling and a short gust",
    [
      "Only the sunrise time",
      "Only persistent warm calm air",
      "Only a sea-level pressure label"
    ],
    "Several simultaneous changes strengthen the interpretation."
  ],
  [
    "A gust arrives before the rain. What could explain that?",
    "The leading outflow edge arrived first",
    [
      "Rain must already have reached every gauge",
      "The wind reading cannot be real",
      "Rain always leads gust fronts"
    ],
    "Cold outflow can spread ahead of the rain."
  ],
  [
    "How much cooling is 24→18°C?",
    "6°C",
    [
      "18°C",
      "24°C",
      "42°C"
    ],
    "24 − 18 = 6°C."
  ],
  [
    "What helps evaluate how surface winds spread?",
    "Wind direction patterns, radar and several station records",
    [
      "Only one gust peak",
      "Only one photograph",
      "Only average temperature"
    ],
    "Spatial observations help trace the boundary."
  ],
  [
    "Western stations shift before eastern stations. What does this suggest?",
    "The boundary moved east",
    [
      "It moved west",
      "Everything happened simultaneously",
      "The boundary stayed fixed"
    ],
    "The changes progress from west to east."
  ],
  [
    "Can a strong downdraft occur with relatively little surface rain?",
    "Yes, evaporation below cloud can cool the descending air",
    [
      "No, rain must reach the gauge",
      "Only if the air warms as it evaporates",
      "Only without a cloud"
    ],
    "Evaporation can strengthen descent while reducing rain at the surface."
  ]
], true);

addPracticeLesson(severeStormLessons,
"radial-rotation",
"How Doppler Radar Detects Rotation",
"Distinguish radial wind, velocity couplets and evidence at ground level.",
"Explore: How Doppler Radar Detects Rotation",
[
  [
    "Same sign",
    "Both locations have inbound radial motion.",
    [
      "Pattern",
      "Same sign"
    ],
    [
      "Left",
      "−16 m/s"
    ],
    [
      "Right",
      "−13 m/s"
    ]
  ],
  [
    "Adjacent inbound and outbound",
    "Opposite velocities lie next to each other and warrant investigation.",
    [
      "Pattern",
      "Inbound beside outbound"
    ],
    [
      "Left",
      "−20 m/s"
    ],
    [
      "Right",
      "+20 m/s"
    ]
  ],
  [
    "Beam above ground",
    "The pattern samples an elevated layer. Look for additional scans and surface reports.",
    [
      "Pattern",
      "Rotation at one level"
    ],
    [
      "Beam height",
      "Above ground"
    ],
    [
      "Check next",
      "Ground reports and other elevations"
    ]
  ]
],
"Illustrative radial velocities relative to the radar.",
[
  [
    "NOAA · Doppler velocity",
    "https://www.noaa.gov/jetstream/velocity"
  ],
  [
    "NOAA NSSL · Radar detection",
    "https://www.nssl.noaa.gov/education/svrwx101/tornadoes/detection/"
  ]
],
[
  [
    "Read radial velocity",
    "Doppler velocity shows movement toward or away from the radar. Motion across its line of sight can produce a small radial reading even when the actual wind is strong."
  ],
  [
    "Read the sign and pattern",
    "In these panels a negative value is inbound and positive is outbound. Adjacent opposing values can suggest rotation, while nearby values of the same sign can reflect broader flow."
  ],
  [
    "Check scans and height",
    "A couplet is a candidate for investigation. Compare successive times, elevations and the surrounding velocity pattern. The beam can sample well above ground."
  ],
  [
    "Separate radar from surface evidence",
    "Reflectivity shows echo strength; velocity shows line-of-sight motion. State what radar observed aloft and what independent observations establish at the surface."
  ]
],
[
  "Distinguish radial wind, velocity couplets and evidence at ground level.",
  "One scan shows −20 and +20 m/s next to one another. What can you report?",
  "Adjacent inbound and outbound motion suggests possible rotation at the sampled height. Ground contact needs separate evidence."
],
[
  [
    "What does radial velocity measure?",
    "The component toward or away from the radar",
    [
      "The entire wind vector",
      "Rainfall depth",
      "Cloud top temperature"
    ],
    "It projects motion onto the radar line of sight."
  ],
  [
    "What can nearly perpendicular motion look like?",
    "Radial velocity near zero",
    [
      "Always maximum inbound velocity",
      "Always maximum outbound velocity",
      "A gauge total"
    ],
    "Cross-beam motion has little line-of-sight component."
  ],
  [
    "What does a negative velocity represent in this example?",
    "Motion toward the radar",
    [
      "Motion away from the radar",
      "No motion in every direction",
      "Rain rate"
    ],
    "The plot uses negative for inbound."
  ],
  [
    "Adjacent −20 and +20 m/s suggest what?",
    "A candidate rotation pattern to investigate",
    [
      "Certain ground contact",
      "No difference between the samples",
      "A precise storm track"
    ],
    "A couplet warrants context and confirmation."
  ],
  [
    "How should you investigate?",
    "Compare consecutive scans, several elevations and surrounding flow",
    [
      "Use only one pixel",
      "Ignore beam elevation",
      "Look only at a daily mean"
    ],
    "Persistence and vertical structure help interpret the pattern."
  ],
  [
    "Why can the scan miss what happens on the ground?",
    "The beam can pass higher than the surface",
    [
      "It always traces ground level",
      "Velocity measures only temperature",
      "The data have no timestamp"
    ],
    "Radar samples aloft along the beam."
  ],
  [
    "How do reflectivity and Doppler velocity differ?",
    "Echo strength versus line-of-sight motion",
    [
      "Both show the full wind vector",
      "Both show ground rain totals directly",
      "Both show only cloud height"
    ],
    "The two products answer different questions."
  ],
  [
    "How should you report possible rotation?",
    "Separate the radar signature from any ground observations",
    [
      "Describe surface contact as confirmed from velocity alone",
      "Ignore ground reports",
      "Always call it a tornado"
    ],
    "State what the evidence establishes and where it was sampled."
  ]
], true);
