const API_BASE =
  "https://api.restcountries.com/countries/v5";

const API_KEY =
  import.meta.env.VITE_REST_COUNTRIES_API_KEY || "rc_live_demo";


/* --------------------------------------------------
   FALLBACK DATA

   If internet/API is unavailable, the website still
   works for the project demonstration.
-------------------------------------------------- */

const fallbackCountries = [

  {
    name: {
      common: "India",
      official: "Republic of India"
    },
    flags: {
      png: "https://flagcdn.com/w320/in.png"
    },
    capital: ["New Delhi"],
    region: "Asia",
    subregion: "Southern Asia",
    population: 1428627663,
    cca3: "IND"
  },

  {
    name: {
      common: "France",
      official: "French Republic"
    },
    flags: {
      png: "https://flagcdn.com/w320/fr.png"
    },
    capital: ["Paris"],
    region: "Europe",
    subregion: "Western Europe",
    population: 68170000,
    cca3: "FRA"
  },

  {
    name: {
      common: "United Arab Emirates",
      official: "United Arab Emirates"
    },
    flags: {
      png: "https://flagcdn.com/w320/ae.png"
    },
    capital: ["Abu Dhabi"],
    region: "Asia",
    subregion: "Western Asia",
    population: 10600000,
    cca3: "ARE"
  },

  {
    name: {
      common: "Indonesia",
      official: "Republic of Indonesia"
    },
    flags: {
      png: "https://flagcdn.com/w320/id.png"
    },
    capital: ["Jakarta"],
    region: "Asia",
    subregion: "South-Eastern Asia",
    population: 281000000,
    cca3: "IDN"
  },

  {
    name: {
      common: "Switzerland",
      official: "Swiss Confederation"
    },
    flags: {
      png: "https://flagcdn.com/w320/ch.png"
    },
    capital: ["Bern"],
    region: "Europe",
    subregion: "Western Europe",
    population: 9000000,
    cca3: "CHE"
  },

  {
    name: {
      common: "Maldives",
      official: "Republic of Maldives"
    },
    flags: {
      png: "https://flagcdn.com/w320/mv.png"
    },
    capital: ["Malé"],
    region: "Asia",
    subregion: "Southern Asia",
    population: 530000,
    cca3: "MDV"
  },

  {
    name: {
      common: "Japan",
      official: "Japan"
    },
    flags: {
      png: "https://flagcdn.com/w320/jp.png"
    },
    capital: ["Tokyo"],
    region: "Asia",
    subregion: "Eastern Asia",
    population: 123000000,
    cca3: "JPN"
  },

  {
    name: {
      common: "Australia",
      official: "Commonwealth of Australia"
    },
    flags: {
      png: "https://flagcdn.com/w320/au.png"
    },
    capital: ["Canberra"],
    region: "Oceania",
    subregion: "Australia and New Zealand",
    population: 27000000,
    cca3: "AUS"
  },

  {
    name: {
      common: "United States",
      official: "United States of America"
    },
    flags: {
      png: "https://flagcdn.com/w320/us.png"
    },
    capital: ["Washington, D.C."],
    region: "Americas",
    subregion: "North America",
    population: 340000000,
    cca3: "USA"
  },

  {
    name: {
      common: "South Africa",
      official: "Republic of South Africa"
    },
    flags: {
      png: "https://flagcdn.com/w320/za.png"
    },
    capital: ["Pretoria"],
    region: "Africa",
    subregion: "Southern Africa",
    population: 63000000,
    cca3: "ZAF"
  }

];


function normalizeCountry(country) {

  return {

    ...country,

    name:
      country.name ||
      {
        common: "Unknown",
        official: "Unknown"
      },

    flags:
      country.flags ||
      {},

    capital:
      country.capital ||
      [],

    region:
      country.region ||
      "Unknown",

    subregion:
      country.subregion ||
      "Unknown",

    population:
      country.population ||
      0,

    cca3:
      country.cca3 ||
      ""

  };

}


/* --------------------------------------------------
   API REQUEST
-------------------------------------------------- */

async function apiRequest(endpoint) {

  const response = await fetch(
    `${API_BASE}${endpoint}`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${API_KEY}`
      }
    }
  );

  if (!response.ok) {

    throw new Error(
      `API request failed: ${response.status}`
    );

  }

  const result = await response.json();

  return result?.data?.objects || [];

}


/* --------------------------------------------------
   GET ALL COUNTRIES
-------------------------------------------------- */

export async function getCountries() {

  try {

    const data = await apiRequest(
      "/?limit=100"
    );

    /*
      If API gives too little data, use fallback.
      This prevents the project from showing
      "0 destinations".
    */

    if (data.length >= 5) {

      return data.map(normalizeCountry);

    }

    throw new Error("API returned insufficient data");

  } catch (error) {

    console.warn(
      "REST Countries API unavailable. Using fallback data."
    );

    return fallbackCountries.map(
      normalizeCountry
    );

  }

}


/* --------------------------------------------------
   GET COUNTRY DETAILS
-------------------------------------------------- */

export async function getCountryByCode(code) {

  try {

    const data = await apiRequest(
      `/codes.alpha_3/${encodeURIComponent(code)}`
    );

    if (data.length > 0) {

      return normalizeCountry(data[0]);

    }

  } catch (error) {

    console.warn(
      "Country details API unavailable."
    );

  }


  /*
    Fallback lookup
  */

  const country =
    fallbackCountries.find(
      (item) =>
        item.cca3.toLowerCase() ===
        String(code).toLowerCase()
    );

  return country
    ? normalizeCountry(country)
    : null;

}