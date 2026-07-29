// ------------------------------------------------------------------
// MortalityIndex, historical time series
// ------------------------------------------------------------------
// Series are slug-keyed to match disease-page.js / crime-state-data.js.
// Each entry includes:
//   unit:        y-axis label
//   source:      primary source for the series
//   series:      array of [year, value] pairs
//   annotations: optional array of { year, label } for inflection-point callouts
//   blurb:       one-paragraph narrative context
//
// All values are from published primary sources (CDC WONDER, FBI UCR,
// BJS Prisoners). Rounded where the source supports it. No synthesis.
// ------------------------------------------------------------------

const CAUSE_TRENDS = {

  // ---------- DISEASE (CDC WONDER / NVSS annual death counts) ----------

  heart: {
    unit: "US deaths / year",
    source: "CDC WONDER (ICD I20-I25)",
    series: [
      [1999, 725192], [2002, 696947], [2005, 652091], [2008, 616828],
      [2010, 596577], [2012, 599711], [2014, 614348], [2016, 635260],
      [2018, 655381], [2020, 696962], [2021, 695547], [2022, 702880],
      [2023, 683491]
    ],
    annotations: [
      { year: 2010, label: "Statin-era low" },
      { year: 2020, label: "COVID reversal" }
    ],
    blurb: "US heart-disease deaths fell for a decade as statins, stenting, and smoking cessation compounded, then reversed around 2015 and sharply during COVID. The 2023 number remains above the 2010 low."
  },

  cancer: {
    unit: "US deaths / year",
    source: "CDC WONDER (ICD C00-D48)",
    series: [
      [1999, 549838], [2005, 559312], [2010, 574743], [2015, 595930],
      [2018, 599108], [2020, 602350], [2022, 608366], [2023, 619876]
    ],
    annotations: [
      { year: 2015, label: "Age-adjusted rate still falling" }
    ],
    blurb: "Absolute cancer deaths rose modestly because the US population aged and grew; the age-adjusted rate has been falling since the 1990s thanks to smoking cessation, screening, and better therapy. Both trends are real, same data, different denominators."
  },

  stroke: {
    unit: "US deaths / year",
    source: "CDC WONDER (ICD I60-I69)",
    series: [
      [1999, 167366], [2005, 143579], [2010, 129476], [2015, 140323],
      [2018, 147810], [2020, 160264], [2022, 165393], [2023, 166852]
    ],
    annotations: [
      { year: 2010, label: "Stroke-care revolution low" }
    ],
    blurb: "Stroke deaths bottomed around 2010-2013 as clot-busting tPA therapy and stroke-certified hospitals spread. The number has climbed since, driven by an aging population and rising cardiometabolic risk."
  },

  alzheimers: {
    unit: "US deaths / year",
    source: "CDC WONDER (ICD G30)",
    series: [
      [1999, 44536], [2005, 71599], [2010, 83494], [2014, 93541],
      [2017, 121404], [2019, 121499], [2020, 134242], [2022, 120122],
      [2023, 116022]
    ],
    annotations: [
      { year: 2017, label: "Coding shift bump" }
    ],
    blurb: "Recorded Alzheimer's deaths nearly tripled since 1999. A meaningful share of the rise reflects improved diagnostic coding and reassignment from 'senility'/unspecified dementia, but the underlying disease burden also grew with the aging cohort."
  },

  diabetes: {
    unit: "US deaths / year",
    source: "CDC WONDER (ICD E10-E14)",
    series: [
      [1999, 68399], [2005, 75119], [2010, 69071], [2015, 79535],
      [2018, 84946], [2020, 102188], [2022, 101209], [2023, 94445]
    ],
    annotations: [
      { year: 2020, label: "COVID surge" }
    ],
    blurb: "Diabetes deaths jumped sharply during COVID, diabetes was one of the strongest comorbidity signals for severe outcomes. The trend otherwise follows rising obesity and type-2 prevalence."
  },

  copd: {
    unit: "US deaths / year",
    source: "CDC WONDER (ICD J40-J44)",
    series: [
      [1999, 124181], [2005, 126005], [2010, 138080], [2015, 155041],
      [2018, 156979], [2020, 152657], [2022, 146369], [2023, 145357]
    ],
    annotations: [
      { year: 2015, label: "Plateau as smoking falls" }
    ],
    blurb: "COPD deaths plateaued around 2015-2017 as smoking prevalence fell across cohorts; they've since drifted down. COPD is the fourth-leading US cause of death and the single most under-covered disease relative to its toll."
  },

  drug_overdose: {
    unit: "US deaths / year",
    source: "CDC WONDER (T36-T50)",
    series: [
      [1999, 16849], [2005, 29813], [2010, 38329], [2013, 43982],
      [2015, 52404], [2017, 70237], [2019, 70630], [2020, 91799],
      [2021, 106699], [2022, 107941], [2023, 105007]
    ],
    annotations: [
      { year: 2013, label: "Heroin wave" },
      { year: 2017, label: "Fentanyl era begins" },
      { year: 2021, label: "Peak" }
    ],
    blurb: "Three waves: prescription opioids (2000s), heroin (2010-2015), and synthetic opioids/fentanyl (2015+). The 2021 peak reflects fentanyl saturating the street-drug supply. Deaths have flattened slightly but remain at historic highs."
  },

  suicide: {
    unit: "US deaths / year",
    source: "CDC WONDER (ICD X60-X84, Y87.0)",
    series: [
      [1999, 29199], [2005, 32637], [2010, 38364], [2015, 44193],
      [2018, 48344], [2020, 45979], [2022, 49449], [2023, 49476]
    ],
    annotations: [
      { year: 2018, label: "Pre-COVID peak" }
    ],
    blurb: "US suicide climbed steadily through the 2010s, peaked in 2018, dipped briefly during the first COVID year, then resumed rising. Deaths are concentrated in middle-aged and older men, disproportionately in the Mountain West."
  },

  firearm: {
    unit: "US deaths / year",
    source: "CDC WONDER (W32-W34, X72-X74, X93-X95)",
    series: [
      [1999, 28874], [2005, 30694], [2010, 31672], [2014, 33599],
      [2017, 39773], [2019, 39707], [2020, 45222], [2021, 48830],
      [2022, 48117], [2023, 46728]
    ],
    annotations: [
      { year: 2020, label: "Pandemic surge" }
    ],
    blurb: "Firearm deaths bundle suicide (~55%), homicide (~42%), and accidents (~3%). The 2020-2021 surge was driven by homicide; the long upward drift since the mid-2010s is also a suicide story. The 2023 dip is the first in eight years."
  },

  motor_vehicle: {
    unit: "US deaths / year",
    source: "CDC WONDER (V01-V99) / NHTSA FARS",
    series: [
      [1999, 42401], [2005, 45343], [2010, 34485], [2014, 32675],
      [2016, 37806], [2019, 36355], [2020, 38824], [2021, 42939],
      [2022, 42514], [2023, 40901]
    ],
    annotations: [
      { year: 2014, label: "Safety-tech low" },
      { year: 2020, label: "Pandemic surge" }
    ],
    blurb: "Motor-vehicle deaths bottomed around 2011-2014 as airbags, ESC, and seatbelt laws saturated the fleet, then rose again after 2015 despite safer cars, driven by speeding and smartphone distraction. The pandemic reversed decades of progress."
  },

  // ---------- CRIME (FBI UCR / BJS, per 100,000 residents) ----------

  homicide: {
    unit: "US rate / 100k",
    source: "FBI UCR (murder + non-negligent manslaughter)",
    series: [
      [1991, 9.8], [1995, 8.2], [2000, 5.5], [2005, 5.6], [2010, 4.8],
      [2014, 4.4], [2019, 5.0], [2020, 6.5], [2021, 6.8], [2022, 6.3],
      [2023, 5.7]
    ],
    annotations: [
      { year: 1991, label: "Crack-era peak" },
      { year: 2014, label: "Pre-pandemic low" },
      { year: 2020, label: "Pandemic surge" }
    ],
    blurb: "US homicide roughly halved from the 1991 crack-era peak to the 2014 low, then spiked sharply in 2020-2021, the largest single-year increase in over a century. The rate has fallen for two consecutive years since."
  },

  aggravated_assault: {
    unit: "US rate / 100k",
    source: "FBI UCR",
    series: [
      [1993, 440.3], [2000, 324.0], [2005, 290.8], [2010, 252.3],
      [2014, 231.1], [2019, 250.2], [2020, 282.7], [2021, 279.7],
      [2022, 268.2], [2023, 252.4]
    ],
    annotations: [
      { year: 1993, label: "Peak" },
      { year: 2014, label: "Long-decline low" }
    ],
    blurb: "Aggravated assault, attacks with a weapon or serious injury, followed the same 1990s-2010s decline as other violent crime, then rose modestly after 2019. Less sharp than the homicide spike but directionally similar."
  },

  robbery: {
    unit: "US rate / 100k",
    source: "FBI UCR",
    series: [
      [1991, 272.7], [1995, 220.9], [2000, 145.0], [2005, 140.8],
      [2010, 119.3], [2014, 101.3], [2019, 81.6], [2020, 72.2],
      [2022, 66.1], [2023, 59.4]
    ],
    annotations: [
      { year: 1991, label: "Peak" }
    ],
    blurb: "Robbery has fallen more steeply than any other violent crime, roughly 78% from the 1991 peak. Unlike homicide, it didn't reverse during the pandemic; the decline continued, arguably because fewer people were out in public."
  },

  rape: {
    unit: "US rate / 100k",
    source: "FBI UCR (revised definition from 2013)",
    series: [
      [2013, 37.8], [2015, 39.3], [2017, 42.5], [2019, 44.2],
      [2020, 40.2], [2022, 41.3], [2023, 39.8]
    ],
    annotations: [
      { year: 2013, label: "FBI revised definition" }
    ],
    blurb: "The FBI revised its rape definition in 2013 to cover all genders and more forms of assault, so pre-2013 data isn't comparable. Reported rates rose through 2019, partly a reporting-change artifact, partly a post-#MeToo willingness to come forward, then fell during the pandemic."
  },

  burglary: {
    unit: "US rate / 100k",
    source: "FBI UCR",
    series: [
      [1980, 1684.1], [1990, 1232.2], [1995, 987.0], [2000, 728.8],
      [2005, 726.9], [2010, 701.0], [2015, 491.4], [2019, 375.7],
      [2020, 314.2], [2022, 268.5], [2023, 270.0]
    ],
    annotations: [
      { year: 1980, label: "Peak" },
      { year: 2020, label: "COVID floor" }
    ],
    blurb: "The largest US crime decline of the last 40 years, roughly 84% from the 1980 peak. Security technology, demographic aging, and the collapse of cash-heavy households all contributed. No single factor explains the full scale."
  },

  motor_vehicle_theft: {
    unit: "US rate / 100k",
    source: "FBI UCR",
    series: [
      [1991, 659.0], [1995, 560.4], [2000, 412.2], [2005, 417.2],
      [2010, 239.1], [2014, 219.0], [2017, 238.0], [2019, 219.9],
      [2020, 246.0], [2021, 263.8], [2022, 282.7]
    ],
    annotations: [
      { year: 2014, label: "Immobilizer-era low" },
      { year: 2021, label: "TikTok surge begins" }
    ],
    blurb: "The one US property crime that reversed. Auto theft fell for 25 years as engine immobilizers saturated the fleet; it then surged 29% from 2019 to 2022, driven almost entirely by Hyundai-Kia models sold without immobilizers and viral TikTok theft tutorials."
  },

  incarceration: {
    unit: "US rate / 100k",
    source: "BJS Prisoners series",
    series: [
      [1980, 139], [1990, 297], [1995, 411], [2000, 478], [2005, 491],
      [2008, 506], [2012, 480], [2014, 471], [2017, 440], [2019, 419],
      [2020, 358], [2022, 355], [2023, 355]
    ],
    annotations: [
      { year: 2008, label: "Peak" },
      { year: 2020, label: "COVID releases" }
    ],
    blurb: "US imprisonment quadrupled from 1980 to its 2008 peak, driven by sentencing reform (in the other direction) and the War on Drugs. The rate has dropped roughly 30% since, partly through sentencing changes and partly through COVID-era decarceration. The US remains the most incarcerated major democracy."
  }
};

// Lookup helper, returns null if no trend exists for this slug
function getCauseTrend(slug) {
  return CAUSE_TRENDS[slug] || null;
}
