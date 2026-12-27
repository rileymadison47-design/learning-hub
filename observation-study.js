'use strict';

const observingLessons = [];
const airQualityLessons = [];

addPracticeLesson(observingLessons,
"station-exposure",
"What Does a Weather Station Represent?",
"Compare station exposure and identify what a reading represents.",
"Explore: What Does a Weather Station Represent?",
[
  [
    "Open grass",
    "The shielded sensor measures 23°C.",
    [
      "Surroundings",
      "Open grass"
    ],
    [
      "Temperature",
      "23°C"
    ],
    [
      "Target",
      "Ambient air"
    ]
  ],
  [
    "Sunlit wall",
    "The reading is 30°C. Check shielding and ventilation.",
    [
      "Surroundings",
      "Sunlit wall"
    ],
    [
      "Temperature",
      "30°C"
    ],
    [
      "Check",
      "Shielding and ventilation"
    ]
  ],
  [
    "Tree shade",
    "The reading is 21°C and describes the local setting.",
    [
      "Surroundings",
      "Tree shade"
    ],
    [
      "Temperature",
      "21°C"
    ],
    [
      "Target",
      "Local environment"
    ]
  ]
],
"Illustrative sensor readings at three exposures. Compare like measurements.",
[
  [
    "NWS · Surface observations",
    "https://www.weather.gov/media/directives/010_pdfs/pd01013002curr.pdf"
  ]
],
[
  [
    "Measure the air you intend to sample",
    "A thermometer can respond to air, direct sunlight and nearby surfaces. A ventilated radiation shield limits heating by direct sunlight while allowing air to pass."
  ],
  [
    "Read the surroundings",
    "Open grass, a sunny wall and tree shade are different environments. A warm wall can heat a sensor and the nearby air. Note surface cover, obstacles, sensor height and airflow."
  ],
  [
    "Choose a fair comparison",
    "If your question is how people feel on a shaded bench, measure there. For a representative comparison across stations, use matching exposure, height and time."
  ],
  [
    "Check a change in the record",
    "If readings jump after relocation, inspect station metadata and compare nearby unchanged stations. Preserve both the readings and the conditions under which they were taken."
  ]
],
[
  "Compare station exposure and identify what a reading represents.",
  "Open grass reads 23°C and a sunny wall 30°C. What do you need before calling the whole district 7°C warmer?",
  "Compare sensor height, shielding, ventilation and nearby sites at the same time."
],
[
  [
    "How much higher is 30°C than 23°C?",
    "7°C",
    [
      "3°C",
      "23°C",
      "53°C"
    ],
    "Subtract 23 from 30."
  ],
  [
    "What can direct sunlight do to an exposed sensor?",
    "Warm the sensor itself",
    [
      "Always cool it",
      "Set its height",
      "Change Celsius to Fahrenheit"
    ],
    "Heating of the instrument can affect the reading."
  ],
  [
    "Which setup is a good starting point for measuring air temperature consistently?",
    "A ventilated radiation shield in open exposure",
    [
      "An unshielded sensor on a sunny wall",
      "A sensor resting on asphalt",
      "A sensor inside a closed hot car"
    ],
    "Shielding and ventilation limit radiative bias."
  ],
  [
    "What does the tree-shade reading best describe?",
    "Air near the shaded bench",
    [
      "The entire city at once",
      "The temperature inside a wall",
      "The afternoon maximum at every station"
    ],
    "The measurement represents its actual exposure."
  ],
  [
    "What helps explain a gap between two sites?",
    "Obstacles, sensor height and simultaneous open-site readings",
    [
      "Only station names",
      "Only today's date",
      "A different colour for each sensor"
    ],
    "Matched readings and site details help isolate exposure."
  ],
  [
    "A station jumps after a move. What next?",
    "Check relocation records and nearby stable stations",
    [
      "Delete the entire record",
      "Assume a regional heat wave",
      "Ignore the timing"
    ],
    "A site change can introduce a step."
  ],
  [
    "How can you test shielding itself?",
    "Compare shielded and unshielded sensors at the same position and height",
    [
      "Change height and time as well",
      "Compare different days and cities",
      "Use only one sensor reading"
    ],
    "Hold other factors as similar as possible."
  ],
  [
    "What goes into a field log?",
    "Temperature, time, height, shielding and surroundings",
    [
      "Temperature alone",
      "Only the model name",
      "Annual rainfall"
    ],
    "Context determines what the reading represents."
  ]
], true);

addPracticeLesson(observingLessons,
"sounding",
"Reading a Weather Balloon Sounding",
"Use temperature and dew point profiles to locate moist layers and inversions.",
"Explore: Reading a Weather Balloon Sounding",
[
  [
    "Dry profile",
    "Temperature and dew point stay well apart.",
    [
      "Temperature",
      "16,12,8,4"
    ],
    [
      "Dew point",
      "8,4,0,−4"
    ],
    [
      "Closest layer",
      "No clear layer"
    ]
  ],
  [
    "Moist layer",
    "Temperature and dew point are closest near 1 km.",
    [
      "Temperature",
      "16,12,8,4"
    ],
    [
      "Dew point",
      "5,6,7,−2"
    ],
    [
      "Closest layer",
      "1.0 km"
    ]
  ],
  [
    "Low inversion",
    "Temperature rises from 8°C at the surface to 12°C at 0.5 km.",
    [
      "Temperature",
      "8,12,9,5"
    ],
    [
      "Dew point",
      "7,6,2,−3"
    ],
    [
      "Inversion",
      "0–0.5 km"
    ]
  ]
],
"Simplified temperature and dew point profiles. Heights are shown in kilometres.",
[
  [
    "NWS · Radiosonde observations",
    "https://www.weather.gov/upperair/factsheet"
  ]
],
[
  [
    "Read the axes",
    "The vertical axis in this simplified chart is height. At each level, compare the temperature and dew point on the horizontal axis. A full radiosonde can also report wind direction and speed."
  ],
  [
    "Locate near saturation",
    "A small temperature–dew point spread suggests moist air near saturation. A 1°C spread at 1 km highlights that layer. It does not establish that rain reaches the surface."
  ],
  [
    "Locate the inversion",
    "An inversion is a layer where temperature rises with height. If the surface is 8°C and the air at 0.5 km is 12°C, the lowest half-kilometre has an inversion."
  ],
  [
    "Remember balloon drift",
    "A sounding samples a path while the balloon rises and can drift downwind. Check a nearby cloud-height observation or satellite image from the same time to assess cloud near the highlighted layer."
  ]
],
[
  "Use temperature and dew point profiles to locate moist layers and inversions.",
  "At 1 km, temperature is 8°C and dew point 7°C. What does this show?",
  "A 1°C spread suggests air close to saturation at that level. Confirm clouds with other observations."
],
[
  [
    "What can a full radiosonde measure besides temperature and moisture?",
    "Winds aloft",
    [
      "Exact future rainfall",
      "Sea-surface wave period",
      "Road temperature everywhere"
    ],
    "A radiosonde can report wind direction and speed."
  ],
  [
    "Temperature 8°C and dew point 7°C. Spread?",
    "1°C",
    [
      "7°C",
      "8°C",
      "15°C"
    ],
    "Subtract the dew point."
  ],
  [
    "Where is the closest approach in the moist example?",
    "1 km",
    [
      "Surface",
      "0.5 km",
      "Every height"
    ],
    "The two curves are closest at 1 km."
  ],
  [
    "Where is the inversion in the third example?",
    "Surface to 0.5 km",
    [
      "Above 1.5 km only",
      "At every height",
      "There is no inversion"
    ],
    "Temperature increases through the lowest layer."
  ],
  [
    "How should you interpret a small spread aloft?",
    "Check observations for a possible cloud layer",
    [
      "Declare surface rain immediately",
      "Assume air is dry",
      "Infer exact visibility at the ground"
    ],
    "Near saturation supports a cloud hypothesis."
  ],
  [
    "What can balloon drift mean?",
    "Upper samples may be horizontally displaced from launch",
    [
      "All levels are directly above launch",
      "The altitude axis disappears",
      "Dew point becomes wind speed"
    ],
    "The balloon follows the wind while rising."
  ],
  [
    "Which source could cross-check a possible cloud layer?",
    "Contemporaneous satellite or cloud-height observations",
    [
      "An unrelated monthly rainfall total",
      "A station name",
      "Yesterday's sunrise time"
    ],
    "Use an observation of clouds near the sounding time."
  ],
  [
    "What do you read before interpreting a sounding?",
    "Vertical-axis units and direction, and the temperature scale",
    [
      "Only the curve colours",
      "Only the file name",
      "Only the highest temperature"
    ],
    "The axes identify the variables and scales."
  ]
], true);

addPracticeLesson(observingLessons,
"observation-qc",
"Quality-Checking an Unusual Observation",
"Separate missing data, plausible weather changes and possible sensor errors.",
"Explore: Quality-Checking an Unusual Observation",
[
  [
    "Weather boundary",
    "Temperature falls and wind shifts, followed by cooling at a nearby station.",
    [
      "Temperature",
      "23 → 18°C"
    ],
    [
      "Wind",
      "South → Northwest"
    ],
    [
      "Nearby stations",
      "Cooling follows"
    ]
  ],
  [
    "Isolated spike",
    "Temperature briefly jumps to 39°C with little change in other variables.",
    [
      "Temperature",
      "23 → 39 → 23°C"
    ],
    [
      "Other variables",
      "Little change"
    ],
    [
      "Check",
      "Instrument and timestamps"
    ]
  ],
  [
    "Missing entry",
    "No value is available at 14:00.",
    [
      "13:00",
      "23°C"
    ],
    [
      "14:00",
      "Missing"
    ],
    [
      "15:00",
      "21°C"
    ]
  ]
],
"Synthetic quality-control examples. A blank represents missing data.",
[
  [
    "NWS · Surface observations",
    "https://www.weather.gov/media/directives/010_pdfs/pd01013002curr.pdf"
  ],
  [
    "NWS · Radiosonde observations",
    "https://www.weather.gov/upperair/factsheet"
  ]
],
[
  [
    "Read missing values correctly",
    "A blank means that the data stream did not supply a usable value. It does not mean zero. Mark an estimate separately if you interpolate."
  ],
  [
    "Look for a physical sequence",
    "A temperature drop with a wind shift and a similar change at nearby stations can trace a passing boundary. Compare the sequence and timing before interpreting a single reading."
  ],
  [
    "Investigate an isolated spike",
    "A jump from 23°C to 39°C and back, without other changes, calls for checks on units, timestamp and equipment. Local changes are still possible, so use independent evidence."
  ],
  [
    "Keep an audit trail",
    "Keep the original value, add a quality flag, and document any exclusion. Check variable, unit, place and time before combining observations."
  ]
],
[
  "Separate missing data, plausible weather changes and possible sensor errors.",
  "One station spikes to 39°C while nearby stations stay steady. How should you handle the report?",
  "Flag it and check equipment and independent observations. Preserve the original entry and the reason for any exclusion."
],
[
  [
    "What does a blank observation mean?",
    "Missing data",
    [
      "Zero temperature",
      "Zero rainfall automatically",
      "A confirmed sensor reading"
    ],
    "A blank does not specify a value."
  ],
  [
    "What is the midpoint estimate between 23°C at 13:00 and 21°C at 15:00?",
    "22°C",
    [
      "21°C",
      "23°C",
      "44°C"
    ],
    "A linear midpoint is 22°C and should be marked as estimated."
  ],
  [
    "Cooling and wind shifts move from one station to another. What could explain this?",
    "A real weather boundary moved through",
    [
      "All stations necessarily failed",
      "Values must be missing",
      "The units changed everywhere"
    ],
    "An ordered sequence supports a moving feature."
  ],
  [
    "What should you check after a 23→39→23°C spike?",
    "Time, units, neighbours and instrument history",
    [
      "Only the maximum",
      "Only the graph colour",
      "Nothing after it returns"
    ],
    "A quality check needs context and independent evidence."
  ],
  [
    "A spike appears at only one station. Does that prove error?",
    "No; check other evidence for a possible local change",
    [
      "Yes in every case",
      "No, it proves a heat wave",
      "It means the data are zero"
    ],
    "A genuinely local change can affect one site."
  ],
  [
    "What is wrong with treating an interpolated value as measured?",
    "It mixes an estimate with actual observations",
    [
      "Interpolation is always exact",
      "Interpolation preserves sensor evidence",
      "It changes only the display colour"
    ],
    "Label inferred values so readers can distinguish them."
  ],
  [
    "What should match before merging two records?",
    "Variable, units, location and time",
    [
      "Only Fahrenheit or Celsius lettering",
      "Only file size",
      "Only the station colour"
    ],
    "The records must describe comparable observations."
  ],
  [
    "What should a quality-control log preserve?",
    "Original value, flag, inclusion decision and evidence",
    [
      "Only the replacement value",
      "Only the cleanest graph",
      "Only the day of the week"
    ],
    "An audit trail makes the decision reproducible."
  ]
], true);

addPracticeLesson(airQualityLessons,
"mixing-layer",
"Temperature Inversions and Vertical Mixing",
"Explain why a shallower mixing layer can raise near-surface concentration.",
"Explore: Temperature Inversions and Vertical Mixing",
[
  [
    "Shallow mixing",
    "The same mass is mixed through 200 m, giving three times the reference concentration.",
    [
      "Mixing height",
      "200 m"
    ],
    [
      "Relative concentration",
      "3×"
    ],
    [
      "Emissions",
      "Unchanged"
    ]
  ],
  [
    "Deep mixing",
    "The same mass is mixed through 600 m, giving the reference concentration.",
    [
      "Mixing height",
      "600 m"
    ],
    [
      "Relative concentration",
      "1×"
    ],
    [
      "Emissions",
      "Unchanged"
    ]
  ],
  [
    "Low inversion",
    "Temperature increases from 6°C near the ground to 10°C at 200 m.",
    [
      "Surface",
      "6°C"
    ],
    [
      "At 200 m",
      "10°C"
    ],
    [
      "Vertical mixing",
      "May be suppressed"
    ]
  ]
],
"Illustrative mixing depths. The dilution comparison holds pollutant mass and horizontal area fixed.",
[
  [
    "EPA · Air sensor guide",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017AWL.TXT"
  ]
],
[
  [
    "Identify an inversion",
    "Temperature normally falls through much of the lower atmosphere but can rise through a shallow layer. Air at 6°C near the ground and 10°C at 200 m marks an inversion."
  ],
  [
    "Compare equal pollutant amounts",
    "If the same mass is mixed over the same horizontal area, volume increases with mixing height. Changing the depth from 200 to 600 m triples the volume and gives one third the concentration."
  ],
  [
    "Why stable layers matter",
    "An inversion can limit vertical exchange. With ongoing emissions and weak ventilation, pollutants may accumulate near the surface. Daytime heating can deepen mixing."
  ],
  [
    "Check the other variables",
    "This is a simple dilution model. Wind can bring material in or take it away, and emissions may change. Compare several locations and times before attributing a measured change to mixing alone."
  ]
],
[
  "Explain why a shallower mixing layer can raise near-surface concentration.",
  "With equal pollutant mass and area, what happens when mixing depth halves?",
  "The mixed volume halves and average concentration doubles in the simple model."
],
[
  [
    "What is air warming with height in a shallow layer called?",
    "Temperature inversion",
    [
      "Rain shadow",
      "Sea breeze",
      "Dry deposition"
    ],
    "Temperature increases through the layer."
  ],
  [
    "Mixing depth triples at fixed mass and area. Concentration?",
    "One third",
    [
      "Three times",
      "Unchanged",
      "Zero"
    ],
    "Concentration is mass divided by volume."
  ],
  [
    "Mixing depth halves at fixed mass and area. Concentration?",
    "Doubles",
    [
      "Halves",
      "Stays unchanged",
      "Quadruples"
    ],
    "Half the volume holds the same mass."
  ],
  [
    "Why can an inversion favour accumulation?",
    "It can suppress vertical mixing near the surface",
    [
      "It eliminates all emissions",
      "It guarantees rain",
      "It triples pollutant mass by itself"
    ],
    "Less vertical dilution can raise concentration."
  ],
  [
    "What helps distinguish mixing from transported pollution?",
    "Wind direction, emissions and nearby observations",
    [
      "Only the chart title",
      "Only the clock time",
      "Only sea-level pressure"
    ],
    "Multiple processes can change local concentration."
  ],
  [
    "What can daytime surface heating do?",
    "Increase vertical mixing",
    [
      "Always suppress all mixing",
      "Remove every particle",
      "Force a new inversion in every case"
    ],
    "Heating can promote turbulence and a deeper mixed layer."
  ],
  [
    "What must stay fixed for the simple depth comparison?",
    "Horizontal area and pollutant mass",
    [
      "Only the concentration",
      "Only the date",
      "Only the monitor brand"
    ],
    "Depth represents volume only when area is fixed."
  ],
  [
    "What helps test the model in reality?",
    "Observations matched across places and times",
    [
      "One unmatched reading",
      "Only a theoretical diagram",
      "A record without timestamps"
    ],
    "Matched measurements can expose transport or emission effects."
  ]
], true);

addPracticeLesson(airQualityLessons,
"particle-transport",
"Wind, Rain and Fine Particles",
"Distinguish transport, dilution and wet removal of fine particles.",
"Explore: Wind, Rain and Fine Particles",
[
  [
    "Light winds",
    "At 4 km/h without an upstream plume, local accumulation is possible.",
    [
      "Wind speed",
      "4 km/h"
    ],
    [
      "Upwind conditions",
      "No transport signal"
    ],
    [
      "Hypothesis",
      "Local buildup possible"
    ]
  ],
  [
    "Upstream haze",
    "At 24 km/h, approaching haze supports transport.",
    [
      "Wind speed",
      "24 km/h"
    ],
    [
      "Upwind conditions",
      "Haze approaching"
    ],
    [
      "Hypothesis",
      "Transport possible"
    ]
  ],
  [
    "Rain passes",
    "The concentration falls from 45 to 18 µg/m³ as rain passes.",
    [
      "Local observation",
      "Rain band passes"
    ],
    [
      "PM₂.₅ concentration",
      "45 → 18 µg/m³"
    ],
    [
      "Hypothesis",
      "Wet removal or wind shift"
    ]
  ]
],
"Illustrative PM₂.₅ observations. A change in concentration alone does not identify its cause.",
[
  [
    "EPA · Air sensor guide",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017AWL.TXT"
  ]
],
[
  [
    "Read the concentration",
    "PM₂.₅ measures the mass of fine particles per volume of air, often in µg/m³. A monitor samples one location over an averaging interval."
  ],
  [
    "Follow the air upstream",
    "A west wind arrives from the west. An upstream particle increase followed by a downstream increase supports transport if the wind connects the sites. Local emissions can also raise concentrations."
  ],
  [
    "Rain can remove particles",
    "Drops capture some particles; rain can also coincide with a wind shift or changes in emissions. A fall from 45 to 18 µg/m³ is 27 µg/m³, but the numbers alone do not identify the cause."
  ],
  [
    "Compare monitors fairly",
    "Match units, time windows and sensor exposure. If only one sensor spikes, compare its surroundings and instrument quality with the other sites."
  ]
],
[
  "Distinguish transport, dilution and wet removal of fine particles.",
  "PM₂.₅ falls from 45 to 18 µg/m³ as a rain band passes. What can you report?",
  "A 27 µg/m³ drop. Wet removal is possible, and wind and source changes should also be checked."
],
[
  [
    "What does µg/m³ represent here?",
    "Particle mass per cubic metre of air",
    [
      "Number of particles per day",
      "Wind speed",
      "Rainfall depth"
    ],
    "The units express mass concentration."
  ],
  [
    "Where does a west wind come from?",
    "West",
    [
      "East",
      "North",
      "South"
    ],
    "Wind direction is named for its origin."
  ],
  [
    "Why might a monitor rise as an upstream plume arrives?",
    "Polluted air was transported into the area",
    [
      "Every particle formed at the monitor",
      "Rain always creates dust",
      "The units must have changed"
    ],
    "Advection can deliver particles from elsewhere."
  ],
  [
    "What evidence best supports transport?",
    "The upwind rise came first and wind connected the sites",
    [
      "Only a downstream rise with no wind data",
      "The sites share a name",
      "The monitors use different time zones"
    ],
    "Timing and direction support the path."
  ],
  [
    "How much did 45→18 µg/m³ decline?",
    "27 µg/m³",
    [
      "18 µg/m³",
      "45 µg/m³",
      "63 µg/m³"
    ],
    "Subtract the later concentration from the earlier one."
  ],
  [
    "A decline coincides with rain. What else matters?",
    "Wind, emissions and other possible changes alongside wet removal",
    [
      "Assume rain was the only cause",
      "Ignore wind data",
      "Treat the fall as zero"
    ],
    "Multiple processes can act together."
  ],
  [
    "Only one monitor spikes. What should you check?",
    "Neighbouring monitors, local sources and instrument status",
    [
      "Assume all sites rose equally",
      "Discard all data",
      "Only the daily maximum"
    ],
    "A local source or instrument issue could explain the difference."
  ],
  [
    "What makes two PM₂.₅ reports comparable?",
    "Matching units and averaging intervals",
    [
      "Only matching graph colours",
      "Only their locations' names",
      "Using a peak and a daily mean interchangeably"
    ],
    "Different averaging windows can describe different behaviour."
  ]
], true);

addPracticeLesson(airQualityLessons,
"ozone-daily",
"Sunlight and Ground-Level Ozone",
"Read daily ozone and particle measurements without confusing their units or mechanisms.",
"Explore: Sunlight and Ground-Level Ozone",
[
  [
    "08:00",
    "Ozone 20 ppb; PM₂.₅ 28 µg/m³.",
    [
      "Time",
      "08:00"
    ],
    [
      "PM₂.₅",
      "28 µg/m³"
    ],
    [
      "Ground-level ozone",
      "20 ppb"
    ]
  ],
  [
    "15:00",
    "Ozone 65 ppb; PM₂.₅ 12 µg/m³.",
    [
      "Time",
      "15:00"
    ],
    [
      "PM₂.₅",
      "12 µg/m³"
    ],
    [
      "Ground-level ozone",
      "65 ppb"
    ]
  ],
  [
    "19:00",
    "Ozone 38 ppb; PM₂.₅ 15 µg/m³.",
    [
      "Time",
      "19:00"
    ],
    [
      "PM₂.₅",
      "15 µg/m³"
    ],
    [
      "Ground-level ozone",
      "38 ppb"
    ]
  ]
],
"Illustrative daily readings. The two panels use different units and scales.",
[
  [
    "EPA · Ozone and fine particles",
    "https://www.epa.gov/sites/default/files/2020-09/documents/epa-454_r-19-003.pdf#page=27"
  ],
  [
    "EPA · Air sensor guide",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017AWL.TXT"
  ]
],
[
  [
    "How ground-level ozone forms",
    "Sunlight drives reactions involving nitrogen oxides and volatile organic compounds. Ozone can accumulate as this chemistry proceeds, while wind and mixing also change what the monitor sees."
  ],
  [
    "Read each unit separately",
    "Ground-level ozone is shown in ppb and PM₂.₅ in µg/m³. In this example ozone rises from 20 to 65 ppb while particles fall from 28 to 12 µg/m³. The numbers cannot be compared as a ratio."
  ],
  [
    "Mixing and chemistry can differ",
    "A deeper mixed layer can dilute a fixed particle mass. Ozone can rise at the same time if chemical production or transport offsets dilution."
  ],
  [
    "Keep conclusions local",
    "Match monitor location, observation time and averaging interval. To test a cause for an ozone rise, examine sunlight, winds and precursor measurements."
  ]
],
[
  "Read daily ozone and particle measurements without confusing their units or mechanisms.",
  "Ozone rises from 20 to 65 ppb, while PM₂.₅ falls from 28 to 12 µg/m³. How should you explain it?",
  "Ozone rose by 45 ppb. The different day patterns are compatible with chemical production, mixing and transport acting differently."
],
[
  [
    "How can ground-level ozone form?",
    "Precursors react in sunlight",
    [
      "Rain directly creates all ozone",
      "Ozone is identical to dust",
      "Air pressure alone makes it"
    ],
    "Photochemistry involving precursor gases can produce ozone."
  ],
  [
    "How much did ozone rise from 20 to 65 ppb?",
    "45 ppb",
    [
      "20 ppb",
      "65 ppb",
      "85 ppb"
    ],
    "65 − 20 = 45 ppb."
  ],
  [
    "Can you compare ozone and PM₂.₅ as a direct ratio of displayed values?",
    "No, they are different variables and units",
    [
      "Yes, the raw ratio is always meaningful",
      "Only by ignoring units",
      "Yes, both values measure mass per cubic metre"
    ],
    "The reported scales differ."
  ],
  [
    "How can deeper mixing affect particles at fixed mass?",
    "Dilute them through more air",
    [
      "Create more particle mass by itself",
      "Force concentrations to double",
      "Guarantee a particular ozone value"
    ],
    "Larger volume lowers average concentration in the simple model."
  ],
  [
    "Why can PM₂.₅ fall while ozone rises?",
    "Particle mixing and ozone chemistry can act differently",
    [
      "Both measures always describe the same pollutant",
      "One instrument must be broken",
      "Sunlight affects all pollutants identically"
    ],
    "Different processes determine the two concentrations."
  ],
  [
    "What helps explain an ozone increase?",
    "Sunlight, winds and precursor information",
    [
      "Only the station name",
      "Only yesterday's temperature",
      "Only ocean tide"
    ],
    "The data help distinguish chemistry from transport."
  ],
  [
    "What should match when comparing measurements?",
    "Location, time and averaging period",
    [
      "Only forecast colours",
      "Only sensor serial number",
      "Only the day number"
    ],
    "Compare values on matching scales."
  ],
  [
    "What can a high reading directly establish?",
    "Concentration was high at that surface site and time",
    [
      "Every part of the region was equally high",
      "It predicts tomorrow exactly",
      "It proves the source"
    ],
    "One monitor describes a particular place and interval."
  ]
], true);
