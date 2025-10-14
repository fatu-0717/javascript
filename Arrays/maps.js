
const countries = [
  { "country": "Somalia", "population": 14742523, city: "Mogadishu" },
  { "country": "South Africa", "population": 56717156, city: "Pretoria" },
  { "country": "Tanzania", "population": 57310019, city: "Dodoma" },
  { "country": "Turkey", "population": 80745020, city: "Ankara" },
  { "country": "Kenya", "population": 49699862, city: "Nairobi" },
  { "country": "Ethiopia", "population": 104957438, city: "Addis Abeba" },
  { "country": "United States", "population": 324459463, city: "Washington" },
  { "country": "United Kingdom", "population": 66181585, city: "London" },
  { "country": "Canada", "population": 36624199, city: "Ottawa" },
];


const countryNames = countries.map(country => country.country);
console.log(countryNames);
// Output: ["Somalia", "South Africa", "Tanzania", "Turkey", "Kenya", "Ethiopia", "United States", "United Kingdom", "Canada"]
