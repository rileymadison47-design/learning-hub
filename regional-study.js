'use strict';

const regionalLessons = [];
const tropicalLessons = [];

addPracticeLesson(regionalLessons,
"sea-breeze",
"Sea Breeze and Land Breeze",
"Explain how differential heating and background wind shape coastal flow.",
"Explore: Sea Breeze and Land Breeze",
[
  [
    "Daytime sea breeze",
    "Warmer land favours surface flow from water toward land.",
    [
      "Land",
      "28°C"
    ],
    [
      "Water",
      "18°C"
    ],
    [
      "Surface wind",
      "Water → land"
    ]
  ],
  [
    "Nighttime land breeze",
    "Cooler land favours surface flow from land toward water.",
    [
      "Land",
      "12°C"
    ],
    [
      "Water",
      "17°C"
    ],
    [
      "Surface wind",
      "Land → water"
    ]
  ],
  [
    "Offshore background wind",
    "Offshore flow can prevent the daytime sea breeze from reaching inland.",
    [
      "Land",
      "28°C"
    ],
    [
      "Water",
      "18°C"
    ],
    [
      "Background wind",
      "Land → water"
    ]
  ]
],
"Simplified coastal cross-section. Local background flow can alter the breeze.",
[
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/chs/science"
  ]
],
[
  [
    "Why the coast can have two winds",
    "Land commonly warms faster than water during the day. Water distributes incoming energy through a deeper mixed layer, so its surface temperature often changes more slowly."
  ],
  [
    "Daytime sea breeze",
    "Warm air over land expands. The resulting pressure differences can drive lower-level air inland from the water. Track wind direction and cooling from the coast inland to identify the moving boundary."
  ],
  [
    "Nighttime land breeze",
    "Land can cool faster after sunset. If the temperature contrast reverses, a shallow breeze can flow from land toward water. A strong regional wind can prevent a reversal or keep a sea breeze near the shore."
  ],
  [
    "Read a moving boundary",
    "Onshore flow can converge with inland air and lift it. Moisture and instability also affect whether clouds or showers form. A shower outflow can mimic the cooling and wind shift, so compare nearby stations and radar."
  ]
],
[
  "Explain how differential heating and background wind shape coastal flow.",
  "Land is 28°C and water is 18°C in both daytime scenes. Why might the inland wind differ?",
  "A strong offshore background wind can oppose or limit inland penetration of the sea breeze."
],
[
  [
    "Which way does a daytime sea breeze blow near the surface?",
    "Water to land",
    [
      "Land to water",
      "Always north",
      "Straight upward only"
    ],
    "The near-surface return flow is onshore."
  ],
  [
    "What can happen when land is cooler than the sea overnight?",
    "An offshore land breeze can develop",
    [
      "An onshore sea breeze is guaranteed",
      "All wind stops",
      "The sea must cool faster"
    ],
    "The daytime temperature contrast can reverse overnight."
  ],
  [
    "What evidence supports the arrival of a sea-breeze front?",
    "A wind shift and cooling progressing from shore inland",
    [
      "One temperature reading from yesterday",
      "A wind shift moving from inland out to sea",
      "Sea surface temperature alone"
    ],
    "A sequence of stations helps track the boundary."
  ],
  [
    "What can a strong offshore wind do?",
    "Make it harder for the sea breeze to penetrate inland",
    [
      "Guarantee a stronger inland sea breeze",
      "Remove all land–water temperature differences",
      "Force rain everywhere"
    ],
    "The background flow opposes inland movement."
  ],
  [
    "Why does water often warm more slowly?",
    "Energy can mix through a deeper layer of water",
    [
      "Water absorbs no sunlight",
      "Land is always colder",
      "Water cannot move heat"
    ],
    "Mixing spreads absorbed energy through more material."
  ],
  [
    "Does convergence guarantee showers?",
    "No; it helps lift air, but moisture and instability also matter",
    [
      "Yes, even in dry stable air",
      "Only when pressure is zero",
      "Yes, at every coastal station"
    ],
    "Lift alone cannot establish precipitation."
  ],
  [
    "A station cools and the wind turns onshore. What else should you check?",
    "Nearby stations and possible shower outflow",
    [
      "Only the station's name",
      "Assume the sea breeze is proven",
      "Ignore any radar echoes"
    ],
    "More than one mechanism can cause the change."
  ],
  [
    "What helps predict inland sea-breeze arrival?",
    "Background wind, land–water temperature contrast and boundary timing",
    [
      "Only yesterday's high",
      "Only the moon phase",
      "Only the distance inland"
    ],
    "The boundary depends on both thermal forcing and background flow."
  ]
], true);

addPracticeLesson(regionalLessons,
"rain-shadow",
"Windward Slopes and Rain Shadows",
"Use cross-ridge wind and moisture to identify likely precipitation contrasts.",
"Explore: Windward Slopes and Rain Shadows",
[
  [
    "Westerly flow",
    "West slope rises first; the east side is the potential rain shadow.",
    [
      "Wind direction",
      "West wind"
    ],
    [
      "First lift",
      "West slope"
    ],
    [
      "Possible rain shadow",
      "East"
    ]
  ],
  [
    "Easterly flow",
    "East slope rises first; the west side is the potential rain shadow.",
    [
      "Wind direction",
      "East wind"
    ],
    [
      "First lift",
      "East slope"
    ],
    [
      "Possible rain shadow",
      "West"
    ]
  ],
  [
    "Dry westerly flow",
    "The west slope still lifts the air, but low moisture can limit cloud and rain.",
    [
      "Wind direction",
      "West wind"
    ],
    [
      "First lift",
      "West slope"
    ],
    [
      "Moisture",
      "Limited"
    ]
  ]
],
"Simplified ridge cross-section. Precipitation also depends on moisture.",
[
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/media/ctp/Advanced%20Radar%20Class%20Material/Advanced_Winter_Weather_Course.pdf#page=75"
  ]
],
[
  [
    "Find the windward slope",
    "A west wind comes from the west, so the west slope is windward. Reverse the wind and the windward slope changes sides."
  ],
  [
    "Lift and cooling",
    "Terrain forces incoming air up. As pressure decreases, the air expands and cools. If it reaches saturation, cloud and precipitation may form on the windward side."
  ],
  [
    "Lee-side descent",
    "Descending air compresses and warms. Relative humidity can fall, helping produce a drier lee side. This rain shadow depends on the actual wind and moisture."
  ],
  [
    "Verify across the ridge",
    "Compare stations over the same time interval and check their elevation and exposure. Dry upstream air can rise without reaching saturation. Flow nearly parallel to the ridge may produce little upslope lift."
  ]
],
[
  "Use cross-ridge wind and moisture to identify likely precipitation contrasts.",
  "Switch from a west wind to an east wind. Which slope now rises first, and does rain necessarily follow?",
  "The east slope becomes windward. Rain still requires sufficient moisture and lift."
],
[
  [
    "Where does a west wind come from?",
    "West",
    [
      "East",
      "North",
      "South"
    ],
    "Wind direction describes its origin."
  ],
  [
    "With an east wind, which slope is windward?",
    "East slope",
    [
      "West slope",
      "Both equally",
      "Neither in every case"
    ],
    "The east-facing slope meets the incoming flow."
  ],
  [
    "What happens to air as terrain lifts it into lower pressure?",
    "It expands and cools",
    [
      "It compresses and warms",
      "It stops changing temperature",
      "It must rain immediately"
    ],
    "Expansion cools the parcel before saturation is guaranteed."
  ],
  [
    "What can happen as air descends the lee slope?",
    "It warms and relative humidity can fall",
    [
      "It expands and cools",
      "Relative humidity must rise",
      "Clouds must form"
    ],
    "Compression warms descending air."
  ],
  [
    "Why might dry air produce no rain even when it rises?",
    "It may never reach saturation",
    [
      "Mountains always prevent cooling",
      "Its pressure never falls",
      "Dry air cannot move vertically"
    ],
    "Lift may not cool the parcel enough."
  ],
  [
    "How should you compare totals from opposite slopes?",
    "Match accumulation window and station location",
    [
      "Compare any two totals",
      "Use only elevation",
      "Treat rainfall rate as a total"
    ],
    "Different times and locations can distort the comparison."
  ],
  [
    "What if wind flows nearly parallel to the ridge?",
    "The cross-ridge component may be weak",
    [
      "Upslope lift must be maximal",
      "The wind reverses by definition",
      "Both slopes always get the same rain"
    ],
    "The across-ridge component helps determine forced ascent."
  ],
  [
    "What best tests the rain-shadow explanation?",
    "Compare rainfall and moisture on days with opposite wind directions",
    [
      "Use one gauge on one day",
      "Compare only air pressure",
      "Ignore upstream moisture"
    ],
    "A direction change tests whether wet and dry sides swap."
  ]
], true);

addPracticeLesson(regionalLessons,
"local-forecast",
"Case Study: Coast to Mountains",
"Write separate local forecasts from matched wind, temperature and rainfall evidence.",
"Explore: Case Study: Coast to Mountains",
[
  [
    "Coastal station",
    "Onshore wind, temperature 25→21°C and 0 mm.",
    [
      "Wind",
      "Onshore"
    ],
    [
      "Temperature",
      "25 → 21°C"
    ],
    [
      "Precipitation",
      "0 mm"
    ]
  ],
  [
    "West slope",
    "West wind, 12 mm and a radar band on the slope.",
    [
      "Wind direction",
      "West wind"
    ],
    [
      "Precipitation total",
      "12 mm"
    ],
    [
      "Radar",
      "Band on the slope"
    ]
  ],
  [
    "Across the ridge",
    "West 12 mm and east 1 mm: an 11 mm contrast.",
    [
      "West total",
      "12 mm"
    ],
    [
      "East total",
      "1 mm"
    ],
    [
      "Difference",
      "11 mm"
    ]
  ]
],
"Fictional rainfall, wind and temperature observations at three nearby locations.",
[
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/chs/science"
  ],
  [
    "NWS · Radar and precipitation guidance",
    "https://www.weather.gov/media/ctp/Advanced%20Radar%20Class%20Material/Advanced_Winter_Weather_Course.pdf#page=75"
  ]
],
[
  [
    "Keep the locations separate",
    "A coastal station, windward foothill and station east of the ridge can sit in different weather within the same hour. Name each site and the period covered by its reading."
  ],
  [
    "Read the coastline clue",
    "A wind shift toward onshore flow and a temperature fall from 25°C to 21°C fit a sea-breeze passage. Check the sequence at nearby stations before assigning the cause."
  ],
  [
    "Read the mountain clue",
    "With a west wind, a rain band on the west slope supports orographic lift. Totals of 12 and 1 mm differ by 11 mm, but they do not give an exact start time."
  ],
  [
    "Write an update",
    "Separate the measured contrast from what you expect next. A reversal can change which slope gets lift. Compare radar and wind observations before revising the forecast."
  ]
],
[
  "Write separate local forecasts from matched wind, temperature and rainfall evidence.",
  "The coast cools by 4°C as wind turns onshore, the west slope gets 12 mm and the east slope gets 1 mm. What is observed and what could change?",
  "Report the site-specific readings. Then identify a wind shift or a change in moisture as a reason to reassess the next period."
],
[
  [
    "How much did the coast cool from 25°C to 21°C?",
    "4°C",
    [
      "−4°C of warming",
      "21°C",
      "46°C"
    ],
    "The temperature fell by four degrees."
  ],
  [
    "What does the coastal wind shift indicate?",
    "Wind began coming from the water",
    [
      "Wind began blowing toward water",
      "The wind must have stopped",
      "The ridge changed location"
    ],
    "Onshore wind comes from the water."
  ],
  [
    "Why might the west slope receive more rain in a moist west wind?",
    "Moist air rises on the windward west slope",
    [
      "The east slope rises first",
      "Air warms as it rises",
      "The west gauge measures humidity"
    ],
    "Windward ascent can cool moist air to saturation."
  ],
  [
    "What is the difference between 12 mm and 1 mm?",
    "11 mm",
    [
      "13 mm",
      "12 mm",
      "6.5 mm"
    ],
    "Subtract the east total from the west total."
  ],
  [
    "What can the accumulation tell you about onset?",
    "The total has a time window; finer observations are needed for onset",
    [
      "It gives the minute rain began",
      "Rain was continuous",
      "Rain started before all observations"
    ],
    "An accumulation does not show timing within the interval."
  ],
  [
    "What changes if the wind reverses?",
    "Which slope receives lift first",
    [
      "All past rainfall totals",
      "The height of the ridge",
      "The units on every gauge"
    ],
    "The previously leeward slope can become windward."
  ],
  [
    "How can you check a coastal boundary's movement?",
    "Compare radar with the sequence of station wind shifts",
    [
      "Use only one station's daily maximum",
      "Look only at the forecast title",
      "Average all wind directions without time"
    ],
    "Matched observations show how the change progressed."
  ],
  [
    "What belongs in a useful local briefing?",
    "Site, observation time, measured value and the main uncertainty",
    [
      "Only one statement for all sites",
      "Only annual rainfall",
      "Only map colours"
    ],
    "The briefing should show where each claim applies."
  ]
], true);

addPracticeLesson(tropicalLessons,
"tropical-structure",
"The Eye, Eyewall and Rainbands",
"Read the structure of a tropical cyclone and distinguish its hazards by location.",
"Explore: The Eye, Eyewall and Rainbands",
[
  [
    "Eye",
    "Relatively light winds and possible descent near the centre.",
    [
      "Location",
      "Near the centre"
    ],
    [
      "Airflow",
      "Possible descent"
    ],
    [
      "Wind",
      "Relatively light"
    ]
  ],
  [
    "Eyewall",
    "Strong ascent and typically the strongest winds around the eye.",
    [
      "Location",
      "Around the eye"
    ],
    [
      "Airflow",
      "Strong ascent"
    ],
    [
      "Hazard",
      "Strong winds and rain"
    ]
  ],
  [
    "Outer rainbands",
    "Spiral bands can produce locally heavy rain far from the centre.",
    [
      "Location",
      "Far from centre"
    ],
    [
      "Structure",
      "Spiral rainbands"
    ],
    [
      "Impact",
      "Locally heavy rain possible"
    ]
  ]
],
"Idealized cyclone. The eye and rainbands vary by storm and time.",
[
  [
    "Further reading",
    "https://www.noaa.gov/jetstream/tropical/tropical-cyclone-introduction"
  ],
  [
    "Further reading",
    "https://www.nhc.noaa.gov/aboutnhcgraphics.shtml"
  ]
],
[
  [
    "Fuel and organization",
    "Warm ocean water supplies heat and moisture. Condensation in deep clouds releases latent heat. Strong vertical wind shear can tilt the circulation and make it harder to maintain an organized core."
  ],
  [
    "Eye and eyewall",
    "A well-developed cyclone can have a relatively calm eye with descending air. Its surrounding eyewall contains strong ascent and typically the strongest winds. Central pressure alone does not locate that wind maximum."
  ],
  [
    "Rainbands farther out",
    "Bands can bring heavy precipitation far from the centre. Moist flow rising over terrain can enhance rain, including inland after the storm leaves the ocean."
  ],
  [
    "Combine the observations",
    "Use satellite or radar to locate the eye and bands, and wind and pressure observations to assess intensity. For a local rainfall question, check the band's track and speed and the forecast accumulation."
  ]
],
[
  "Read the structure of a tropical cyclone and distinguish its hazards by location.",
  "A town misses the eyewall but a rainband stalls nearby. Does missing the eyewall rule out heavy rain?",
  "No. A persistent outer band can bring heavy rain far from the eye."
],
[
  [
    "What can warm ocean water supply to a cyclone?",
    "Heat and moisture",
    [
      "Solid ice only",
      "Friction only",
      "Dry air only"
    ],
    "Air–sea exchange supplies energy and water vapor."
  ],
  [
    "Where do a mature cyclone's strongest winds typically occur?",
    "Eyewall",
    [
      "Centre of the eye",
      "Every outer rainband",
      "Only over land"
    ],
    "The eyewall surrounds the relatively calmer eye."
  ],
  [
    "What does the central pressure reading tell you directly?",
    "Pressure at the centre, without locating the strongest winds",
    [
      "Exact winds everywhere",
      "Exact rainfall at every station",
      "The location of all rainbands"
    ],
    "Wind distribution requires additional observations."
  ],
  [
    "Can heavy rain occur far from the eye?",
    "Yes, when an outer rainband passes",
    [
      "Only inside the eye",
      "Only at the wind maximum",
      "Never over land"
    ],
    "Rainband hazards extend beyond the core."
  ],
  [
    "How can strong vertical wind shear affect a cyclone?",
    "Tilt or disrupt its organized structure",
    [
      "Guarantee a stronger eye",
      "Stop all surface winds immediately",
      "Remove all rainband moisture"
    ],
    "Different wind speeds and directions aloft can disrupt alignment."
  ],
  [
    "Why can heavy rain continue inland?",
    "Moisture can remain and terrain can lift the air",
    [
      "The ocean is the only place rain can fall",
      "Land immediately removes all water vapor",
      "The eye is required for rain"
    ],
    "Inland lift can sustain precipitation in moist air."
  ],
  [
    "What helps assess local rainfall?",
    "Band location and speed, plus local accumulation forecasts",
    [
      "Central pressure alone",
      "Only the storm name",
      "Only the cone width"
    ],
    "Rainfall depends on the band's path and duration."
  ],
  [
    "A satellite image shows a clear eye. What next?",
    "Use other observations to assess structure and intensity",
    [
      "Infer the exact wind maximum from the picture",
      "Assume all rain is confined to the eye",
      "Ignore available wind data"
    ],
    "A single image does not measure every hazard."
  ]
], true);

addPracticeLesson(tropicalLessons,
"track-cone",
"Forecast Cone and Wind Extent",
"Distinguish uncertainty in the centre track from the area affected by wind or rain.",
"Explore: Forecast Cone and Wind Extent",
[
  [
    "Centre track",
    "The shaded cone represents uncertainty in forecast centre positions.",
    [
      "Map layer",
      "Centre track"
    ],
    [
      "Cone boundary",
      "Based on past track errors"
    ],
    [
      "Wind extent",
      "Check separately"
    ]
  ],
  [
    "Wind extent",
    "The port lies outside the cone but inside the outlined wind area.",
    [
      "Map layer",
      "Strong-wind extent"
    ],
    [
      "Port",
      "Outside the cone"
    ],
    [
      "Possible impact",
      "Inside wind extent"
    ]
  ],
  [
    "Outer rainbands",
    "The port is away from the centre line. Use the local rainfall forecast.",
    [
      "Map layer",
      "Outer rainbands"
    ],
    [
      "Port",
      "Away from centre line"
    ],
    [
      "Check next",
      "Local rainfall forecast"
    ]
  ]
],
"Illustrative track and hazard layers. Shapes are not to scale.",
[
  [
    "Further reading",
    "https://www.nhc.noaa.gov/aboutcone.shtml"
  ],
  [
    "Further reading",
    "https://www.nhc.noaa.gov/aboutnhcgraphics.shtml"
  ]
],
[
  [
    "What the cone represents",
    "The cone shows uncertainty around the forecast positions of the storm centre, based on historical track errors. A wider cone at longer lead times means greater track uncertainty."
  ],
  [
    "What the cone leaves out",
    "Wind radii describe how far winds above a threshold extend. Rainbands and surge have different footprints. A port outside the cone can still be inside an area of strong winds."
  ],
  [
    "Treat the centre line as a forecast",
    "The line is one predicted path. The actual centre can pass elsewhere. Look at layers for the hazard you care about, including local rainfall products with a valid period."
  ],
  [
    "Compare updates consistently",
    "Compare centre track, winds and rainfall from the same issue time. Verify the centre's position and a local rainband as separate predictions."
  ]
],
[
  "Distinguish uncertainty in the centre track from the area affected by wind or rain.",
  "The port is outside the cone but inside the strong-wind outline. Are the maps contradictory?",
  "No. One concerns the centre's possible positions. The other concerns the reach of a wind threshold."
],
[
  [
    "What does the forecast cone represent?",
    "Uncertainty in forecast storm-centre positions",
    [
      "The extent of all rain",
      "The full surge zone",
      "The area of certain hurricane-force wind"
    ],
    "The cone describes the centre track."
  ],
  [
    "Why does the cone generally widen later in the forecast?",
    "Centre-position uncertainty can increase with lead time",
    [
      "The storm must get larger",
      "Rainfall must grow",
      "The storm must speed up"
    ],
    "Longer-range track forecasts can be less certain."
  ],
  [
    "Can a port outside the cone experience strong wind?",
    "Yes; wind extent is a separate layer",
    [
      "No, the cone contains all impacts",
      "Only after the cyclone ends",
      "Only if the port moves into the cone"
    ],
    "Winds can extend far from the predicted centre."
  ],
  [
    "What does the centre line guarantee?",
    "It is a forecast path and does not guarantee passage along it",
    [
      "The centre will follow it exactly",
      "All rain falls on it",
      "All ports to its east stay dry"
    ],
    "The actual track can differ."
  ],
  [
    "Which product helps estimate local rainfall?",
    "A local accumulation forecast with its valid period",
    [
      "Only the centre line",
      "Only the storm category",
      "Only one wind radius"
    ],
    "Use a product that predicts the requested hazard."
  ],
  [
    "Two storms have similar cones but different wind radii. What differs?",
    "The area that can experience winds above a threshold",
    [
      "The definition of forecast lead time",
      "The position of every tide gauge",
      "The units of rainfall"
    ],
    "Wind radii describe wind coverage separately from track uncertainty."
  ],
  [
    "How should you compare a new advisory?",
    "Read the updated track and hazard maps from one issue time",
    [
      "Keep mixing old and new issue times",
      "Read just the previous centre line",
      "Assume all hazard layers stayed fixed"
    ],
    "Matched issue times give a consistent forecast picture."
  ],
  [
    "Why verify rain and centre track separately?",
    "They predict different locations or features",
    [
      "The centre is always inside the heaviest rain",
      "Rain cannot occur outside the cone",
      "A rain gauge measures the centre track"
    ],
    "A good track forecast does not settle local rain placement."
  ]
], true);

addPracticeLesson(tropicalLessons,
"surge-rain",
"Storm Surge and Inland Rainfall",
"Read coastal water levels against a common datum and distinguish rain-driven flooding.",
"Explore: Storm Surge and Inland Rainfall",
[
  [
    "Lower tide",
    "1.0 m tide plus 1.5 m surge gives 2.5 m above the shared datum.",
    [
      "Astronomical tide",
      "1.0 m"
    ],
    [
      "Storm surge",
      "1.5 m"
    ],
    [
      "Combined water level",
      "2.5 m"
    ]
  ],
  [
    "Higher tide",
    "2.0 m tide plus 1.5 m surge gives 3.5 m above the shared datum.",
    [
      "Astronomical tide",
      "2.0 m"
    ],
    [
      "Storm surge",
      "1.5 m"
    ],
    [
      "Combined water level",
      "3.5 m"
    ]
  ],
  [
    "Inland rain",
    "The inland forecast is 120 mm in 12 hours. Check streams and drainage separately from surge.",
    [
      "Inland forecast",
      "120 mm in 12 hours"
    ],
    [
      "Key evidence",
      "Streams and drainage"
    ],
    [
      "Surge map",
      "Separate from inland rain"
    ]
  ]
],
"Illustrative water levels share a datum. The inland rainfall panel describes a separate hazard.",
[
  [
    "Further reading",
    "https://www.nhc.noaa.gov/surge/inundation/interactive_example/"
  ],
  [
    "Further reading",
    "https://www.nhc.noaa.gov/aboutnhcgraphics.shtml"
  ]
],
[
  [
    "Tide plus surge",
    "Storm surge is the storm-driven rise above the predicted astronomical tide. Storm tide is the combined level. A tide of 1.0 m and surge of 1.5 m give 2.5 m above their shared reference in this simple example."
  ],
  [
    "Timing and reference levels",
    "The same 1.5 m surge combined with a 2.0 m tide gives 3.5 m. Confirm the datum before comparing levels. Water depth over land also depends on ground elevation; wave effects may add to the impacts."
  ],
  [
    "Rainfall and inland water",
    "Heavy rain can fill drainage systems and increase streamflow. A slow storm can prolong rainfall. Inland impacts can occur outside the area shown on a surge map."
  ],
  [
    "Use the map for the question",
    "For a coastal site, check the local inundation product and valid period. For an inland site, compare rainfall accumulation, drainage and river information. Some places can experience both mechanisms."
  ]
],
[
  "Read coastal water levels against a common datum and distinguish rain-driven flooding.",
  "One report gives 3.5 m above a datum, another gives a depth above ground. Can you treat them as the same number?",
  "No. You need the common reference and local ground elevation to compare them."
],
[
  [
    "What is 1.0 m tide plus 1.5 m surge on the same datum?",
    "2.5 m",
    [
      "0.5 m",
      "1.5 m",
      "3.5 m"
    ],
    "Add the two components in the simplified model."
  ],
  [
    "What happens if tide rises from 1.0 to 2.0 m with surge fixed at 1.5 m?",
    "The level increases from 2.5 to 3.5 m",
    [
      "The level stays 2.5 m",
      "The level drops by 1 m",
      "The surge doubles"
    ],
    "Only the tide term changes."
  ],
  [
    "Water is 3.5 m above a datum and ground is at 3.0 m on that datum. Simplified depth?",
    "0.5 m",
    [
      "3.5 m",
      "3.0 m",
      "6.5 m"
    ],
    "Subtract ground elevation from water elevation."
  ],
  [
    "What can heavy inland rainfall cause?",
    "River flooding and surface inundation",
    [
      "Only astronomical tide",
      "Only saltwater surge",
      "No flooding away from the coast"
    ],
    "Runoff can exceed the capacity of streams and drainage."
  ],
  [
    "What should you check before comparing two water levels?",
    "Datum and whether a number is a depth above ground",
    [
      "Only chart colour",
      "Only the printed font",
      "Only local rainfall"
    ],
    "A depth and an elevation are different quantities."
  ],
  [
    "What is most relevant to coastal surge inundation for one site?",
    "A local surge inundation map and its valid time",
    [
      "Only a national temperature map",
      "Only the centre line",
      "Yesterday's inland gauge total"
    ],
    "Use the hazard product for that place and period."
  ],
  [
    "How do you evaluate coastal and inland impacts in one storm?",
    "Check coastal water and inland rain and rivers separately",
    [
      "Apply the surge map to all inland sites",
      "Use only the storm category",
      "Treat all water as rain runoff"
    ],
    "The hazards have different mechanisms."
  ],
  [
    "What helps assess flooding at a site that may face both mechanisms?",
    "Surge mapping plus local rainfall and drainage information",
    [
      "Only central pressure",
      "Only the ocean tide far away",
      "One unrelated radar frame"
    ],
    "Both coastal and rain-driven contributions can matter."
  ]
], true);
