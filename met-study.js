'use strict';

const metStudy = {
  "met-101-atmosphere": {
    "goals": [
      "Read a temperature profile",
      "distinguish temperature from pressure",
      "estimate the tropopause."
    ],
    "chapters": [
      [
        "Why pressure drops with height",
        "Gravity holds the atmosphere close to Earth. At sea level, air supports the weight of a taller column above it than at a mountain summit. This is why pressure falls with height even in a layer where temperature rises. A reading in hPa measures pressure, while °C measures temperature."
      ],
      [
        "Follow the balloon profile",
        "Read altitude vertically and temperature horizontally. Moving left as you climb means cooling. The general pattern is cooling in the troposphere, warming in the stratosphere, cooling in the mesosphere and warming in the thermosphere. A shallow nighttime inversion can still be part of the troposphere."
      ],
      [
        "Why weather is concentrated near the ground",
        "The surface absorbs sunlight and exchanges energy with nearby air. As moist air rises, it expands in lower pressure and cools. At saturation, water vapor can condense into cloud droplets. In the stratosphere, ozone absorbs ultraviolet radiation, contributing to a temperature profile that discourages vertical mixing."
      ],
      [
        "Estimate a boundary from measurements",
        "Suppose temperatures at 10, 12 and 15 km are −48, −54 and −51°C. The change from cooling to warming suggests a boundary near 12 km. More measurements would narrow that estimate. The diagram stretches layers for clarity, and the actual tropopause varies with latitude and season."
      ]
    ],
    "guided": [
      "Compare the two layers",
      "Move the balloon from 5 to 10 km and from 20 to 40 km. Predict temperature and pressure changes for each interval.",
      "The first interval cools and the second warms. Pressure falls in both intervals."
    ],
    "sources": [
      [
        "NOAA · Layers of the Atmosphere",
        "https://www.noaa.gov/jetstream/atmosphere/layers-of-atmosphere"
      ],
      [
        "NOAA · Air Pressure",
        "https://www.noaa.gov/jetstream/atmosphere/air-pressure"
      ]
    ],
    "quiz": [
      [
        "Balloon rises from 20 to 40 km. What happens?",
        [
          "Temperature and pressure fall",
          "Temperature rises and pressure falls",
          "Temperature and pressure rise",
          "Temperature stays constant and pressure rises"
        ],
        1,
        "In the stratosphere temperature generally rises with height while pressure falls."
      ],
      [
        "The line slopes left as altitude rises. What can you read directly?",
        [
          "Actual layer thickness",
          "Rate of pressure decrease",
          "Temperature falls",
          "Cloud droplets form"
        ],
        2,
        "The horizontal axis shows temperature."
      ],
      [
        "The surface is 0°C, 300 m is 3°C and 2 km is −5°C. What could explain this?",
        [
          "The stratosphere starts at 300 m",
          "Pressure increases at 300 m",
          "The troposphere restarts at 2 km",
          "A shallow inversion in the troposphere"
        ],
        3,
        "A local inversion does not change the identity of the layer."
      ],
      [
        "At 10, 12 and 15 km temperatures are −48, −54 and −51°C. Where is the likely boundary?",
        [
          "Near 12 km",
          "Everywhere below 10 km",
          "Definitely above 15 km",
          "Always the mean altitude"
        ],
        0,
        "The temperature trend changes near 12 km."
      ],
      [
        "What helps explain warming with height in the stratosphere?",
        [
          "Pressure increases with height",
          "Ozone absorbs ultraviolet radiation",
          "The cold ground directly cools it",
          "More water vapor creates rain"
        ],
        1,
        "Ozone absorbs solar ultraviolet energy."
      ],
      [
        "Which sequence explains cloud formation in rising air?",
        [
          "Lower pressure → expansion and cooling → condensation near saturation",
          "Higher pressure → expansion → vapor disappears",
          "Lower pressure → compression → warming",
          "More vapor → immediate rain without cooling"
        ],
        0,
        "Rising air expands and cools in lower surrounding pressure."
      ],
      [
        "Two layers look equally tall. What comparison does this diagram support?",
        [
          "Equal actual thickness",
          "Equal pressure differences",
          "Direction of temperature change",
          "Equal mass of air"
        ],
        2,
        "The diagram stretches the altitude axis to show each trend."
      ],
      [
        "The boundary is higher near the equator than near the poles. What should you do?",
        [
          "Assume pressure is identical",
          "Discard one observation",
          "Use 12 km everywhere",
          "Estimate each boundary from its own temperature profile"
        ],
        3,
        "The tropopause varies with place and season."
      ]
    ]
  },
  "met-101-wind": {
    "goals": [
      "Compare pressure at a common reference level",
      "calculate gradients",
      "distinguish pressure force from actual wind."
    ],
    "chapters": [
      [
        "Compare pressures fairly",
        "A summit reading of 850 hPa and a coastal reading of 1015 hPa include the effect of elevation. A surface analysis usually uses sea-level pressure so horizontal differences are easier to compare. Check the reference level on the map first."
      ],
      [
        "Turn isobar spacing into a gradient",
        "Isobars connect equal pressure. A difference of 4 hPa across 50 km is 8 hPa per 100 km. Across 200 km it is 2 hPa per 100 km. When comparing maps, check both contour intervals and map scale."
      ],
      [
        "Force is not the same as wind direction",
        "The pressure gradient force points across the isobars from higher pressure to lower pressure. The Coriolis effect deflects moving air to the right in the Northern Hemisphere. With surface friction, wind around a Northern Hemisphere low generally spirals inward counterclockwise."
      ],
      [
        "Look at the gradient where you are",
        "The lowest central pressure does not automatically identify the strongest local wind. Read the nearby change in pressure over distance. If a station reports weaker winds than expected, check the observation time, exposure and local terrain."
      ]
    ],
    "guided": [
      "Compare two gradients",
      "Compare a 2 hPa change over 50 km and an 8 hPa change over 100 km.",
      "They are 4 and 8 hPa per 100 km. The second gradient is stronger."
    ],
    "sources": [
      [
        "NOAA · Air Pressure",
        "https://www.noaa.gov/jetstream/atmosphere/air-pressure"
      ],
      [
        "NOAA · Origin of Wind",
        "https://www.noaa.gov/jetstream/synoptic/origin-of-wind"
      ]
    ],
    "quiz": [
      [
        "What do you need to compare 850 hPa at a summit with 1015 hPa at the coast?",
        [
          "Pressures adjusted to a common level",
          "Only the temperature difference",
          "Treat the summit as a low centre",
          "Average the two values"
        ],
        0,
        "Pressure normally falls with elevation."
      ],
      [
        "What is 4 hPa over 50 km per 100 km?",
        [
          "2 hPa",
          "4 hPa",
          "8 hPa",
          "12 hPa"
        ],
        2,
        "Doubling the distance doubles the equivalent pressure change."
      ],
      [
        "Which gradient is larger, A at 4 hPa per 100 km or B at 6 hPa per 200 km?",
        [
          "B",
          "They are equal",
          "The absolute pressure is required",
          "A"
        ],
        3,
        "B is only 3 hPa per 100 km."
      ],
      [
        "Which direction does the pressure gradient force point?",
        [
          "Low pressure to high pressure",
          "High pressure to low pressure",
          "Always east",
          "Along the isobars"
        ],
        1,
        "It points perpendicular to the isobars toward lower pressure."
      ],
      [
        "How does surface wind typically move near a Northern Hemisphere low?",
        [
          "Clockwise and outward",
          "Straight toward the centre",
          "Counterclockwise and slightly inward",
          "Isobar spacing sets direction by itself"
        ],
        2,
        "Coriolis deflection and friction shape the circulation."
      ],
      [
        "What helps locate stronger winds around a 985 hPa low?",
        [
          "Local isobar interval and spacing",
          "Only the difference from 1000 hPa",
          "The size of the L label",
          "Always choose the lowest pressure"
        ],
        0,
        "The local gradient matters more than the centre value alone."
      ],
      [
        "Why not compare the apparent isobar gaps on maps of different scales?",
        [
          "Isobars become temperature contours",
          "The same on-screen gap may represent different distances",
          "All units change to Pa",
          "Adjusted pressures cannot be compared"
        ],
        1,
        "Check actual distance and contour interval."
      ],
      [
        "The map suggests strong winds but a station reports weak winds. What should you check?",
        [
          "Timing, station location and terrain",
          "Replace pressure values with wind speeds",
          "Use only the centre pressure",
          "Ignore the station"
        ],
        0,
        "Observations and maps can differ in time, exposure and scale."
      ]
    ]
  },
  "met-101-humidity": {
    "goals": [
      "Compare moisture measurements",
      "predict the effect of heating",
      "distinguish dew and fog."
    ],
    "chapters": [
      [
        "Two different moisture measurements",
        "Relative humidity is actual vapor pressure divided by saturation vapor pressure at the air temperature, expressed as a percentage. Dew point is the temperature to which air must cool to reach saturation at unchanged vapor content. At the same pressure, a higher dew point generally indicates more water vapor."
      ],
      [
        "Heating and cooling the same air",
        "When air warms without gaining moisture, its saturation vapor pressure increases, so relative humidity falls. Cooling does the reverse. If the dew point stays at 12°C, cooling from 24°C to 16°C shrinks the temperature–dew point spread from 12°C to 4°C."
      ],
      [
        "What changes at saturation",
        "At the dew point, relative humidity is about 100%. Further cooling can condense some vapor. A spread of 4°C says how much cooling is needed, not that relative humidity is 96%."
      ],
      [
        "Dew or fog?",
        "Grass can cool faster than the air at thermometer height. A moist layer next to the grass can reach saturation and produce dew even when the station temperature is above the dew point. Fog is made of droplets suspended in air near the ground."
      ]
    ],
    "guided": [
      "Warm a parcel without adding moisture",
      "Air starts at 16°C with a dew point of 12°C. Warm it to 24°C without changing pressure or moisture. Predict the spread and relative humidity.",
      "The spread grows from 4°C to 12°C. Relative humidity drops from about 77% to about 47%."
    ],
    "sources": [
      [
        "NOAA · Station Plot Symbols",
        "https://www.weather.gov/arx/why_dewpoint_vs_humidity"
      ]
    ],
    "quiz": [
      [
        "Air is 19°C with a dew point of 12°C. How much cooling reaches saturation?",
        [
          "19°C",
          "12°C",
          "7°C",
          "31°C"
        ],
        2,
        "Subtract the dew point from the air temperature."
      ],
      [
        "Warm air from 16°C to 24°C at fixed pressure and moisture. What changes?",
        [
          "Dew point stays steady; relative humidity falls",
          "Dew point rises; relative humidity stays steady",
          "Dew point falls; relative humidity rises",
          "Both become 24°C"
        ],
        0,
        "The saturation vapor pressure increases as air warms."
      ],
      [
        "At the same pressure, A is 12/11°C and B is 28/16°C (temperature/dew point). What is true?",
        [
          "B is closer to saturation; A has more vapor",
          "A is closer to saturation; B has more vapor",
          "Both have the same relative humidity",
          "A is closer to saturation and must have more vapor"
        ],
        1,
        "A has the smaller spread, B the higher dew point."
      ],
      [
        "Does a 4°C spread mean 96% relative humidity?",
        [
          "Always",
          "No; it is the cooling needed to reach saturation",
          "Yes, if pressure is adjusted to sea level",
          "It means 40% humidity"
        ],
        1,
        "Degrees and percentages are different quantities."
      ],
      [
        "Air cools to its dew point without gaining vapor. What can further cooling cause?",
        [
          "Pressure instantly reaches zero",
          "Relative humidity approaches zero",
          "Some water vapor condenses",
          "Dew point must rise 10°C"
        ],
        2,
        "Further cooling beyond saturation can change vapor into liquid water."
      ],
      [
        "A station reports 9°C and a dew point of 7°C, but grass is wet with dew. Why?",
        [
          "The grass was colder than the sensor height",
          "Humidity had to be zero yesterday",
          "Dew forms only as temperature rises",
          "The unit must be hPa"
        ],
        0,
        "Air beside the cooler grass can reach saturation first."
      ],
      [
        "What are droplets suspended in air near the ground called?",
        [
          "Rain only",
          "Dew",
          "A pressure inversion",
          "Fog"
        ],
        3,
        "Dew sits on a surface, while fog is suspended."
      ],
      [
        "Overnight air cools from 18°C to 15°C and the dew point rises from 12°C to 14°C. What should you investigate?",
        [
          "Cooling automatically raises the dew point",
          "Moisture added or a different air mass arrived",
          "Precipitation must occur",
          "Relative humidity must fall"
        ],
        1,
        "Cooling alone does not explain the rise in dew point."
      ]
    ]
  },
  "met-101-clouds": {
    "goals": [
      "Distinguish clouds from vapor",
      "explain cooling and particle growth",
      "interpret virga."
    ],
    "chapters": [
      [
        "What makes a cloud visible?",
        "Water vapor is invisible. A cloud consists of liquid droplets, ice crystals or both, which scatter light."
      ],
      [
        "Cooling on the way up",
        "A rising parcel encounters lower pressure, expands and cools. At saturation, droplets can form on aerosol particles. Similar parcels that reach saturation at similar heights may form a level cloud base."
      ],
      [
        "From tiny particles to precipitation",
        "In warm clouds, larger drops can collide and coalesce with smaller droplets. Ice particles can also grow in clouds. The air below cloud base helps determine whether they reach the ground as rain or snow."
      ],
      [
        "Where the precipitation goes",
        "Falling particles can evaporate or sublimate in dry air. Virga is a precipitation streak that does not reach the ground. If radar shows echoes but the rain gauge is dry, compare location, time and sampling height first."
      ]
    ],
    "guided": [
      "Separate cloud formation from surface rain",
      "Use the cloud formation and precipitation stages. Predict what a radar and a surface rain gauge could show if the air below is very dry.",
      "Cloud formation makes small particles visible. Radar can detect falling particles aloft even if evaporation leaves the gauge dry."
    ],
    "sources": [
      [
        "NOAA · How Clouds Form",
        "https://www.noaa.gov/jetstream/clouds/how-clouds-form"
      ],
      [
        "NOAA · Precipitation",
        "https://www.weather.gov/crp/weather_education"
      ],
      [
        "NOAA · Clouds and Precipitation",
        "https://marine.weather.gov/glossary.php?word=virga"
      ]
    ],
    "quiz": [
      [
        "What is visible in a white cloud?",
        [
          "Droplets or ice crystals",
          "Water vapor gas",
          "Lines of pressure",
          "Only nitrogen and oxygen"
        ],
        0,
        "Droplets and ice scatter light."
      ],
      [
        "What sequence can follow a parcel's rise?",
        [
          "Compression → cooling → saturation",
          "Expansion → warming → saturation",
          "Expansion → cooling → possible saturation",
          "Condensation → higher pressure → ascent"
        ],
        2,
        "The parcel expands and cools as surrounding pressure decreases."
      ],
      [
        "Why might a cloud produce no surface precipitation?",
        [
          "All cloud droplets are hail",
          "Particles may stay small or evaporate below",
          "Low pressure prevents falling",
          "Condensation makes all water disappear"
        ],
        1,
        "Cloud formation happens before growth and travel to the ground."
      ],
      [
        "How do drops often grow in a warm cloud?",
        [
          "Warming automatically grows every drop",
          "All vapor vanishes and leaves only dust",
          "Drops raise pressure aloft",
          "Droplets collide and coalesce"
        ],
        3,
        "Drops falling at different speeds can meet and merge."
      ],
      [
        "Snow melts in a deep warm layer and stays above freezing afterward. What can reach the ground?",
        [
          "Rain",
          "Unmelted snow",
          "Hail for certain",
          "Only dew"
        ],
        0,
        "Melted particles stay liquid in warm air."
      ],
      [
        "Streaks below a cloud vanish in dry air before reaching the ground. What is that?",
        [
          "The edge of the atmosphere",
          "Virga",
          "Cloud droplets forming only on the ground",
          "A high surface rain total"
        ],
        1,
        "Virga is precipitation that does not reach the ground."
      ],
      [
        "Radar shows an echo but a surface gauge reads zero. What should you check first?",
        [
          "Declare heavy rain from the echo",
          "Replace the gauge reading with reflectivity",
          "Sampling location, time and height",
          "Rule out collision and coalescence"
        ],
        2,
        "First check whether the instruments sampled the same part of the storm."
      ],
      [
        "Similar parcels saturate at similar altitudes. What might you see?",
        [
          "A cloud base at roughly the same height",
          "The same rain amount everywhere",
          "All atmospheric vapor vanishes",
          "No pressure above that level"
        ],
        0,
        "Droplets start forming near the same height."
      ]
    ]
  },
  "met-101-fronts": {
    "goals": [
      "Read front symbols",
      "explain lift",
      "use observations to identify passage."
    ],
    "chapters": [
      [
        "Where air masses get their properties",
        "An air mass develops characteristic temperature and moisture over its source region. Air moving over a warm ocean can gain moisture, so its properties can change during travel."
      ],
      [
        "Read the boundary and its direction",
        "Cold-front triangles point in the direction the colder air advances. Warm-front semicircles show the advance of warmer air. A stationary front alternates triangles and semicircles on opposite sides."
      ],
      [
        "Lift can create different cloud patterns",
        "Cold air can undercut warmer air at a cold front. Warm air can ascend gradually over colder air ahead of a warm front. Either can produce clouds when the rising air is moist enough to reach saturation."
      ],
      [
        "Use more than one station",
        "A temperature drop alone can also occur at night. Check wind direction, dew point and when nearby stations recorded similar changes. A moving boundary should leave an ordered sequence of clues."
      ]
    ],
    "guided": [
      "Track an eastbound cold front",
      "A front is just west of town and the triangles point east. Is the town ahead or behind? What measurements could confirm passage?",
      "The town is ahead. Compare temperature, dew point and wind direction before and after passage, including at nearby stations."
    ],
    "sources": [
      [
        "NOAA · Air Masses",
        "https://www.noaa.gov/jetstream/synoptic/air-masses"
      ],
      [
        "NOAA · Weather Maps",
        "https://www.noaa.gov/jetstream/wxmaps"
      ]
    ],
    "quiz": [
      [
        "Dry continental air moves over warm ocean water. What can change?",
        [
          "It can gain moisture",
          "Its properties can never change",
          "The ocean always cools and dries it",
          "Only its direction can change"
        ],
        0,
        "Air exchanges moisture and energy with the surface below."
      ],
      [
        "Blue triangles point west. Which way is the cold front moving?",
        [
          "East",
          "Only toward higher pressure",
          "West",
          "Opposite the triangles"
        ],
        2,
        "The triangles point in the advancing direction."
      ],
      [
        "A town lies just east of an eastbound cold front. Where is the town?",
        [
          "Behind",
          "Ahead",
          "Definitely in the cold air",
          "Its position is unknowable"
        ],
        1,
        "The boundary is moving toward the town."
      ],
      [
        "Air at 26°C advances into 33°C air. Which front fits?",
        [
          "Warm front because both are above freezing",
          "Neither, because both are warm",
          "Only humidity matters",
          "Cold front because the advancing air is cooler"
        ],
        3,
        "Cold and warm are relative to the air on the other side."
      ],
      [
        "What can form a wide cloud shield ahead of a warm front?",
        [
          "Warm air gradually rises over colder air",
          "Cold air escapes into space",
          "Equal pressure always dries the air",
          "Warm air only sinks and compresses"
        ],
        0,
        "Broad lift can bring a wide area to saturation."
      ],
      [
        "Why might a cold front bring little rain?",
        [
          "No rain rules out a front",
          "Little rain reverses its direction",
          "Air can be too dry to reach saturation",
          "Dew point must exceed temperature"
        ],
        2,
        "Lift does not guarantee saturation."
      ],
      [
        "One station cools. What strengthens the front-passage case?",
        [
          "That one temperature is enough",
          "Compare timing, temperature, wind and dew point at nearby stations",
          "Use a single cloud photograph for the whole day",
          "Compare isobar text colours"
        ],
        1,
        "A moving set of changes helps distinguish a front from nighttime cooling."
      ],
      [
        "Triangles and semicircles alternate on opposite sides. Which front?",
        [
          "Cold",
          "Warm",
          "Occluded",
          "Stationary"
        ],
        3,
        "That is the standard stationary-front symbol."
      ]
    ]
  },
  "met-101-map": {
    "goals": [
      "Check valid time",
      "interpret isobars and station plots",
      "distinguish observations and forecasts."
    ],
    "chapters": [
      [
        "Start with the map's valid time",
        "A surface analysis is a snapshot. Before comparing maps, make sure they show the same kind of data and check the valid times. A single snapshot gives a position, while successive maps help show movement."
      ],
      [
        "Work from large scale to local",
        "Find the relative highs and lows, compare isobar spacing using identical contour intervals, and read the front symbols. Closely spaced isobars suggest a steeper pressure gradient."
      ],
      [
        "Read station observations",
        "Temperature and dew point together reveal how close the air is to saturation. A station wind barb points toward the direction the wind comes from. Front symbols point toward the direction the front is moving."
      ],
      [
        "What can you report?",
        "An analysis can show a station ahead of a front with a small temperature–dew point spread. It does not by itself say when rain will start. Use successive analyses, radar and forecasts to narrow the timing."
      ]
    ],
    "guided": [
      "Write a two-sentence briefing",
      "Choose the station with the stronger pressure-gradient signal, locate it relative to the front, and calculate its temperature–dew point spread.",
      "B has closer isobars, is ahead of the eastbound cold front and has a 2°C spread. Arrival time and rainfall still need more evidence."
    ],
    "sources": [
      [
        "NOAA · Weather Maps",
        "https://www.noaa.gov/jetstream/wxmaps"
      ],
      [
        "NOAA · Station Plot Symbols",
        "https://www.wpc.ncep.noaa.gov/dailywxmap/wxsymbols.html"
      ]
    ],
    "quiz": [
      [
        "What should you check before comparing two maps for frontal motion?",
        [
          "Only the brightness",
          "The size of the L",
          "Valid times and data types",
          "Ignore titles"
        ],
        2,
        "Compare the same type of analysis at different valid times."
      ],
      [
        "Four-hPa isobars are closer around B than A. What does that suggest?",
        [
          "Stronger winds are more likely near B",
          "Rain has already started at B",
          "A always has zero pressure",
          "B's exact wind speed is known"
        ],
        0,
        "The same pressure change over a shorter distance means a steeper gradient."
      ],
      [
        "Cold-front triangles point east and B lies east of the front. Where is B?",
        [
          "Behind a warm front",
          "Ahead of a cold front",
          "Definitely south of a stationary front",
          "Behind a cold front"
        ],
        1,
        "The front is moving toward B."
      ],
      [
        "A is 11/1°C and B is 18/16°C (temperature/dew point). Which is closer to saturation?",
        [
          "A has the 2°C spread",
          "They have the same spread",
          "B has 2 mm of rain",
          "B has a 2°C spread and is closer"
        ],
        3,
        "A's spread is 10°C; B's is 2°C."
      ],
      [
        "A station barb points west and nearby front triangles point east. What do they mean?",
        [
          "Both come from the east",
          "Wind comes from the west; the front moves east",
          "Wind comes from the east; the front moves west",
          "They mean the same thing"
        ],
        1,
        "A barb shows origin; front triangles show movement."
      ],
      [
        "Which statement is an observation on the map?",
        [
          "Rain starts at B at 15:00",
          "The front disappears tomorrow",
          "B is 18°C with a dew point of 16°C",
          "B will gust to 70 km/h"
        ],
        2,
        "Temperature and dew point are recorded on the map."
      ],
      [
        "What helps estimate when the front reaches B?",
        [
          "Comparable maps at different valid times and a forecast",
          "The length of B's name",
          "Changing the map colour",
          "Reading the same pressure again"
        ],
        0,
        "Movement between times gives an estimate of speed."
      ],
      [
        "Which briefing sticks to the evidence?",
        [
          "Heavy rain at B is guaranteed by 14:00",
          "B is behind the front with 100% humidity",
          "A is closer to saturation than B",
          "B is ahead of the front with a 2°C spread; rainfall needs more evidence"
        ],
        3,
        "Separate observed conditions from what remains uncertain."
      ]
    ]
  }
};

function studyQuiz(id) {
  return metStudy[id]?.quiz;
}

Object.assign(metStudy, {
  "met-101-heating": {
    "goals": [
      "Read an energy budget",
      "distinguish sunlight from temperature",
      "identify an inversion."
    ],
    "chapters": [
      [
        "Radiation and the surface",
        "Sunlight carries energy by radiation. Surfaces absorb part of it and emit infrared radiation. A net gain can warm the surface, while a net loss can cool it."
      ],
      [
        "Timing the daily peak",
        "Incoming sunlight can peak before temperature. If a surface still gains more than it loses after noon, it can keep warming, even as the rate of warming slows."
      ],
      [
        "Wet versus dry surfaces",
        "The same energy input can yield different temperature changes. Some energy at a wet surface goes into evaporation instead of raising temperature."
      ],
      [
        "Nighttime cooling",
        "Clouds emit infrared radiation back toward the surface. On a clear night, the surface may lose energy more quickly. Air at 2°C near the ground and 6°C at 200 m shows a temperature inversion."
      ]
    ],
    "guided": [
      "Compare three energy budgets",
      "Calculate net energy for input/output pairs 9/6, 5/4 and 1/4.",
      "The budgets are +3, +1 and −3. The switch occurs between the last two observations."
    ],
    "sources": [
      [
        "NOAA · Atmospheric Energy",
        "https://www.noaa.gov/jetstream/atmosphere/energy"
      ]
    ],
    "quiz": [
      [
        "How does energy travel from the Sun to Earth?",
        [
          "Conduction",
          "Radiation",
          "Surface convection",
          "Condensation only"
        ],
        1,
        "Radiation transfers energy without direct contact."
      ],
      [
        "Input is 5 and output is 7. What is the net gain?",
        [
          "+2",
          "0",
          "−2",
          "+12"
        ],
        2,
        "Net gain is input minus output."
      ],
      [
        "The budget goes from +3 at noon to +1 in the afternoon. What is happening?",
        [
          "Heating continues more slowly",
          "Cooling has started",
          "Temperature must be fixed",
          "Output is zero"
        ],
        0,
        "The budget stays positive."
      ],
      [
        "Why can wet and dry surfaces respond differently to equal absorbed energy?",
        [
          "Wet ground has no budget",
          "Sunlight stops over dry ground",
          "Both must have the same temperature",
          "Evaporation can use some energy at the wet surface"
        ],
        3,
        "Not all absorbed energy goes into warming a surface."
      ],
      [
        "The surface is 2°C and air at 200 m is 6°C. What is this?",
        [
          "Typical cooling with height",
          "A temperature inversion",
          "100% relative humidity",
          "The start of the stratosphere"
        ],
        1,
        "Temperature increases through this layer."
      ],
      [
        "Why can the temperature peak after noon?",
        [
          "Net energy input can remain positive after noon",
          "Energy output always stops after noon",
          "Temperature and sunlight are identical",
          "The surface absorbs sunlight only at night"
        ],
        0,
        "Weaker sunlight can still exceed energy losses."
      ],
      [
        "Which comparison of clear and cloudy nights is plausible?",
        [
          "There is no radiation on clear nights",
          "Clouds cannot emit infrared at night",
          "Clear skies can allow stronger net radiative cooling",
          "Cloudy nights always warm"
        ],
        2,
        "Clouds emit infrared back toward the ground."
      ],
      [
        "The budget is +1 at 15:00 and −2 at 18:00. What can you conclude?",
        [
          "The maximum was exactly at 17:00",
          "The surface reached 0°C at 18:00",
          "Cooling definitely began before 15:00",
          "The budget changed sign between observations; temperature needs its own measurements"
        ],
        3,
        "Two budget values do not establish the exact temperature maximum."
      ]
    ]
  },
  "met-101-stability": {
    "goals": [
      "Compare parcel and environmental temperature",
      "predict buoyancy",
      "explain latent heating."
    ],
    "chapters": [
      [
        "Compare at the same height",
        "A warm parcel is generally less dense than cooler surroundings at equal pressure. Buoyancy depends on the comparison at the parcel’s present height rather than its starting temperature."
      ],
      [
        "A rising parcel can cool and still rise",
        "Rising air expands as pressure drops. A parcel that cools from 20°C to 15°C can still be buoyant if the environment at that height is 12°C."
      ],
      [
        "Stability describes the response to displacement",
        "In a stable environment, a lifted parcel tends to return. In an unstable environment it can keep rising. A mountain can force air upward even when the air is stable."
      ],
      [
        "Saturation changes the cooling rate",
        "Condensation releases latent heat, which partly offsets expansion cooling. Moisture, suspended water and ice, and mixing can also affect real-world buoyancy."
      ]
    ],
    "guided": [
      "Compare one parcel in two environments",
      "A 15°C parcel is in a layer at 18°C in A and 12°C in B. Find parcel minus environment.",
      "A: −3°C and downward tendency. B: +3°C and upward tendency."
    ],
    "sources": [
      [
        "NOAA · Parcel Theory",
        "https://www.noaa.gov/jetstream/upperair/parcel-theory"
      ]
    ],
    "quiz": [
      [
        "Which is less dense at equal pressure, all else equal?",
        [
          "12°C air",
          "18°C air",
          "They always have equal density",
          "Altitude is required"
        ],
        1,
        "Warmer air is generally less dense at equal pressure."
      ],
      [
        "A parcel cools from 20°C to 15°C. Its surroundings at the new height are 12°C. Which way is buoyancy?",
        [
          "Upward",
          "Downward",
          "Neutral",
          "The initial temperature makes it unknowable"
        ],
        0,
        "The parcel is warmer than its current surroundings."
      ],
      [
        "A parcel is 15°C and the environment is 18°C. What is the difference and tendency?",
        [
          "+3°C, upward",
          "0°C, neutral",
          "−3°C, downward",
          "−3°C, upward"
        ],
        2,
        "Parcel minus environment is −3°C."
      ],
      [
        "A lifted parcel tends to return to its original height. What is the response?",
        [
          "Unstable",
          "Neutral",
          "Definitely saturated",
          "Stable"
        ],
        3,
        "A restoring tendency is a sign of stability."
      ],
      [
        "Can stable air rise over a mountain?",
        [
          "Yes, terrain can force it upward",
          "No external force can move stable air",
          "Only near the ground",
          "Only if pressure increases with altitude"
        ],
        0,
        "Stability describes the response after displacement."
      ],
      [
        "Parcel and environment are both 15°C in a temperature-only model. What follows?",
        [
          "Strong ascent",
          "No temperature-driven buoyancy",
          "Certain descent",
          "Latent heating is guaranteed"
        ],
        1,
        "Their temperature difference is zero."
      ],
      [
        "How does latent heating affect a saturated parcel that continues rising?",
        [
          "Temperature always rises",
          "Pressure rises with altitude",
          "Cooling may be slower than for an unsaturated parcel",
          "Water never changes phase"
        ],
        2,
        "Condensation partly offsets cooling from expansion."
      ],
      [
        "What else can affect buoyancy besides temperature?",
        [
          "Station name length",
          "Map background",
          "Font size",
          "Water vapor and suspended liquid or ice"
        ],
        3,
        "Moisture and particle loading affect density."
      ]
    ]
  },
  "met-101-lift": {
    "goals": [
      "Identify forced lift",
      "find windward slopes",
      "separate the trigger from continuing buoyancy."
    ],
    "chapters": [
      [
        "Four ways to start ascent",
        "Surface heating can make a parcel buoyant. Terrain and fronts can force it upward. Surface winds that converge can also lead to ascent."
      ],
      [
        "Follow the wind over terrain",
        "A west wind first encounters the west slope. That slope is windward. A wind reversal can swap the windward and leeward sides."
      ],
      [
        "Follow pressure through the path",
        "Rising air expands and cools; falling air compresses and warms. Moist air that cools enough can make clouds on the windward side, while descent can lower relative humidity on the lee side."
      ],
      [
        "Find the lifted air at a front",
        "At a cold front, denser cold air can slide beneath the warmer air ahead. The warmer air is lifted. Its moisture and stability help determine whether it produces clouds or continues rising."
      ]
    ],
    "guided": [
      "Reverse the wind",
      "Compare the windward slope in a west wind and an east wind. What changes if the air is dry?",
      "The west slope is windward in a west wind and the east slope in an east wind. Dry air may rise without reaching saturation."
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
    "quiz": [
      [
        "Which example shows forced ascent?",
        [
          "Flat land becomes lower at night",
          "Wind is pushed up a mountainside",
          "Ascent is certain without a comparison",
          "A warmer parcel rises by itself"
        ],
        1,
        "The mountain forces the air upward."
      ],
      [
        "A west wind meets a mountain. Which slope is windward?",
        [
          "West",
          "East",
          "Always north",
          "Every slope"
        ],
        0,
        "The west slope faces the incoming air."
      ],
      [
        "Wind switches to easterly. What changes?",
        [
          "Air can no longer rise",
          "Pressure increases with height",
          "The east side becomes windward",
          "All terrain becomes dry"
        ],
        2,
        "An east wind comes from the east."
      ],
      [
        "Air descends the lee slope. What tends to happen?",
        [
          "Expansion and cooling",
          "Condensation is certain",
          "No change",
          "Compression and warming, with lower relative humidity"
        ],
        3,
        "Pressure increases as the air descends."
      ],
      [
        "What air is mainly lifted at a cold front?",
        [
          "Colder air behind it",
          "Warmer air ahead of the advancing cold air",
          "Mountain-top air only",
          "Only air already saturated"
        ],
        1,
        "Cold air can wedge under the warmer air ahead."
      ],
      [
        "Sun-warmed air becomes warmer than nearby air. What can start its rise?",
        [
          "Buoyancy",
          "Zero surface pressure",
          "Front triangles",
          "Falling hail"
        ],
        0,
        "Warmer air at the same height can be less dense."
      ],
      [
        "Moist air rises but stops short of saturation. What can happen?",
        [
          "A thunderstorm must form",
          "Fog is inevitable",
          "No visible cloud forms",
          "Pressure must rise during ascent"
        ],
        2,
        "Ascent alone does not guarantee condensation."
      ],
      [
        "What helps tell whether a forcibly lifted parcel will keep rising?",
        [
          "Text size in a cloud photo",
          "Front colour alone",
          "The mountain name and elevation only",
          "Parcel and environmental temperature and moisture at the same height"
        ],
        3,
        "The lift trigger and continued buoyancy are separate questions."
      ]
    ]
  },
  "met-101-thunderstorms": {
    "goals": [
      "Identify ingredients and stages",
      "interpret downdrafts",
      "distinguish current rain from growth."
    ],
    "chapters": [
      [
        "Ingredients of a developing storm",
        "Thunderstorms commonly need moisture, instability and a trigger. An updraft carries warm, moist air upward. A growing cloud can show that vertical motion is continuing."
      ],
      [
        "Maturity and downdrafts",
        "Precipitation falls as an updraft continues nearby. Evaporation can cool the air below cloud base and increase its density, reinforcing a downdraft."
      ],
      [
        "Outflow and new cells",
        "Descending air spreads near the ground. It can cut off a cell’s warm, moist inflow and can also lift air at its leading edge. New cells can form while older cells weaken."
      ],
      [
        "Dissipation can still be rainy",
        "When inflow weakens, an individual cell can stop growing while existing drops continue to fall. Compare images and airflow over time to distinguish growth from decay."
      ]
    ],
    "guided": [
      "Compare mature and dissipating cells",
      "Look for rain, updrafts and continued warm, moist inflow in both diagrams.",
      "Both can have rain. Maturity has stronger coexisting updraft and downdraft; dissipation has weaker inflow."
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
    "quiz": [
      [
        "Which ingredients commonly support thunderstorms?",
        [
          "Dryness, stability and calm only",
          "Moisture, instability and a lift trigger",
          "Cold air, high pressure and dryness",
          "Moisture alone"
        ],
        1,
        "Moisture, continued ascent and a way to start it are distinct ingredients."
      ],
      [
        "A tall cloud grows while the updraft dominates. Which stage fits a single cell?",
        [
          "Developing",
          "Dissipating",
          "Stationary front",
          "Mature only"
        ],
        0,
        "Vertical growth and a dominant updraft suggest development."
      ],
      [
        "Rain evaporates in dry air below the cloud. What can happen?",
        [
          "Air always warms and rises",
          "Pressure becomes zero",
          "Cooling can strengthen a downdraft",
          "The downdraft must stop"
        ],
        2,
        "Evaporative cooling can increase density."
      ],
      [
        "Prominent updrafts and downdrafts coexist and rain reaches the ground. What stage fits?",
        [
          "Before growth",
          "Developing only",
          "Dissipating only",
          "Mature"
        ],
        3,
        "Mature cells typically show both kinds of motion."
      ],
      [
        "Why can light rain persist during dissipation?",
        [
          "Existing precipitation can still fall",
          "The updraft must be at its fastest",
          "Maturity always resumes after 12 minutes",
          "Rain occurs only during development"
        ],
        0,
        "Existing drops do not vanish when the inflow weakens."
      ],
      [
        "What can happen when a cool downdraft spreads at the surface?",
        [
          "All updrafts always strengthen",
          "It can cut off inflow and trigger lift at its outer edge",
          "The surface warms everywhere",
          "Clouds can never form outside it"
        ],
        1,
        "Outflow can suppress an existing cell and help start another."
      ],
      [
        "Which evidence best distinguishes a growing cell from a weakening one?",
        [
          "Rain alone",
          "Photo file size",
          "Images over time and evidence of inflow or downdrafts",
          "Different contrast in the same photo"
        ],
        2,
        "Change through time and airflow are useful clues."
      ],
      [
        "One cell weakens within a larger storm. What can happen next?",
        [
          "The whole storm must end immediately",
          "Every cell is at the same stage",
          "New cells cannot form",
          "New cells may develop if conditions remain favourable"
        ],
        3,
        "The lifetime of one cell is not the lifetime of the whole system."
      ]
    ]
  }
});

// Each authored question gives the key first, then three common misreadings.
function addStudy(id, goals, chapters, guided, questions) {
  const positions = [1, 3, 0, 2, 1, 0, 3, 2];
  const offset = Array.from(id).reduce((sum, char) => sum + char.charCodeAt(0), 0) % positions.length;
  metStudy[id] = {
    goals, chapters, guided: guided.length === 2 ? ['상황에 적용하기', ...guided] : guided, sources: [],
    quiz: questions.map(([prompt, correct, distractors, feedback], index) => {
      const options = [...distractors];
      const position = positions[(index + offset) % positions.length];
      options.splice(position, 0, correct);
      return [prompt, options, position, feedback];
    })
  };
}
