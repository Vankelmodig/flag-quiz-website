const countryCodes = ["AD", "AE", "AF", "AG", "AI", "AK", "AL", "AM", "AN", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ",
  "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BM", "BN", "BO", "BR", "BS", "BT", "BW", "BY", "BZ",
  "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ",
  "DE", "DJ", "DK", "DM", "DO", "DZ",
  "EC", "EE", "EG", "EH", "ER", "ES", "ET",
  "FI", "FJ", "FK", "FM", "EF", "FR",
  "GA", "GB", "GD", "GE", "GG", "GH", "GI", "GL", "GM", "GN", "GQ", "GR", "GS", "GT", "GU", "GW", "GY",
  "HK", "HN", "HR", "HT", "HU",
  "ID", "IE", "IL", "IM", "IN", "IQ", "IR", "IS", "IT",
  "JE", "JM", "JO", "JP",
  "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ",
  "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY",
  "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ",
  "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ",
  "OM",
  "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PN", "PR", "PS", "PT", "PW", "PY",
  "QA",
  "RE", "RO", "RS", "RU", "RW",
  "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SY", "SZ",
  "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ",
  "UA", "UG", "US", "UY", "UZ",
  "VA", "VC", "VE", "VG", "VI", "VN", "VU",
  "WF", "WS",
  "YE", "YT",
  "ZA", "ZM", "ZW"];
const countryNames = [
  "Andorra", "United Arab Emirates", "Afghanistan", "Antigua and Barbuda", "Anguilla", "Alaska", "Albania", "Armenia", "Netherlands Antilles",
  "Angola", "Antarctica", "Argentina", "American Samoa", "Austria",
  "Australia", "Aruba", "Åland Islands", "Azerbaijan", "Bosnia and Herzegovina",
  "Barbados", "Bangladesh", "Belgium", "Burkina Faso", "Bulgaria",
  "Bahrain", "Burundi", "Benin", "Bermuda",
  "Brunei", "Bolivia", "Brazil", "Bahamas",
  "Bhutan", "Botswana", "Belarus", "Belize",
  "Canada", "Cocos Islands", "DR Congo", "Central African Republic", "Congo",
  "Switzerland", "Côte d'Ivoire", "Cook Islands", "Chile", "Cameroon",
  "China", "Colombia", "Costa Rica", "Cuba", "Cabo Verde",
  "Curaçao", "Christmas Island", "Cyprus", "Czechia", "Germany",
  "Djibouti", "Denmark", "Dominica", "Dominican Republic", "Algeria",
  "Ecuador", "Estonia", "Egypt", "Western Sahara", "Eritrea",
  "Spain", "Ethiopia", "Finland", "Fiji",
  "Falkland Islands", "Micronesia", "Evil Finland", "France", "Gabon",
  "United Kingdom", "Grenada", "Georgia", "Guernsey",
  "Ghana", "Gibraltar", "Greenland", "Gambia", "Guinea",
  "Equatorial Guinea", "Greece", "South Georgia and the South Sandwich Islands", "Guatemala", "Guam",
  "Guinea-Bissau", "Guyana", "Hong Kong", "Honduras",
  "Croatia", "Haiti", "Hungary", "Indonesia",
  "Ireland", "Israel", "Isle of Man", "India",
  "Iraq", "Iran", "Iceland", "Italy", "Jersey",
  "Jamaica", "Jordan", "Japan", "Kenya", "Kyrgyzstan",
  "Cambodia", "Kiribati", "Comoros", "Saint Kitts and Nevis", "North Korea",
  "South Korea", "Kuwait", "Cayman Islands", "Kazakhstan", "Laos",
  "Lebanon", "Saint Lucia", "Liechtenstein", "Sri Lanka", "Liberia",
  "Lesotho", "Lithuania", "Luxembourg", "Latvia", "Libya",
  "Morocco", "Monaco", "Moldova", "Montenegro", "Saint Martin",
  "Madagascar", "Marshall Islands", "Macedonia", "Mali", "Myanmar",
  "Mongolia", "Macao", "Northern Mariana Islands", "Martinique", "Mauritania",
  "Montserrat", "Malta", "Mauritius", "Maldives", "Malawi",
  "Mexico", "Malaysia", "Mozambique", "Namibia", "New Caledonia",
  "Niger", "Norfolk Island", "Nigeria", "Nicaragua", "Netherlands",
  "Norway", "Nepal", "Nauru", "Niue",
  "New Zealand", "Oman", "Panama", "Peru", "French Polynesia",
  "Papua New Guinea", "Philippines", "Pakistan", "Poland",
  "Pitcairn", "Puerto Rico", "Palestine", "Portugal", "Palau",
  "Paraguay", "Qatar", "Réunion", "Romania", "Serbia",
  "Russia", "Rwanda", "Saudi Arabia", "Solomon Islands", "Seychelles",
  "Sudan", "Sweden", "Singapore", "Saint Helena", "Slovenia",
  "Slovakia", "Sierra Leone", "San Marino", "Senegal",
  "Somalia", "Suriname", "South Sudan", "Sao Tome and Principe", "El Salvador",
  "Syrian Arab Republic", "Eswatini", "Turks and Caicos Islands", "Chad",
  "French Southern Territories", "Togo", "Thailand", "Tajikistan", "Tokelau",
  "Timor-Leste", "Turkmenistan", "Tunisia", "Tonga", "Turkey",
  "Trinidad and Tobago", "Tuvalu", "Taiwan", "Tanzania", "Ukraine",
  "Uganda", "America", "Uruguay", "Uzbekistan",
  "Vatican", "Saint Vincent and the Grenadines", "Venezuela", "Virgin Islands", "Virgin Islands",
  "Vietnam", "Vanuatu", "Wallis and Futuna", "Samoa",
  "Yemen", "Mayotte", "South Africa", "Zambia", "Zimbabwe"
];
let input = document.getElementById("input");
let result = document.getElementById("result");
let enter = document.getElementById("enter");
let skip = document.getElementById("skip");
let reveal = document.getElementById("reveal");
let randomIndex = Math.floor(Math.random() * countryCodes.length);
let randomCode = countryCodes[randomIndex];
let randomName = countryNames[randomIndex];

function getRandomFlagUrl(style = "flat", size = 64) {
  randomIndex = Math.floor(Math.random() * countryCodes.length);
  randomCode = countryCodes[randomIndex];
  randomName = countryNames[randomIndex];
  return `https://flagsapi.com/${randomCode}/${style}/${size}.png`;
}

let flagUrl = getRandomFlagUrl("shiny", 64);

let imgElement = document.createElement("img");
imgElement.src = flagUrl;
imgElement.id = "flag";
console.log(randomCode)

let targetDiv = document.getElementById("contentDiv");
targetDiv.appendChild(imgElement);

input.addEventListener("keydown", function(event){
  if (event.key === 'Enter'){
    if (input.value.toLowerCase() === randomCode.toLowerCase() || input.value.toLowerCase() === randomName.toLowerCase() ){
      setTimeout(function(){
        flagUrl = getRandomFlagUrl("shiny", 64);
        imgElement.src = flagUrl;
        console.log(randomCode)
      }, 1000);
    result.innerHTML = "Correct"
    input.value = ""
    } else {
      result.innerHTML = "Wrong"
    }
  }
})

enter.addEventListener("click", function(event) {
    if (input.value.toLowerCase() === randomCode.toLowerCase() || input.value.toLowerCase() === randomName.toLowerCase() ){
      setTimeout(function(){
        flagUrl = getRandomFlagUrl("shiny", 64);
        imgElement.src = flagUrl;
        console.log(randomCode)
      }, 1000);
    result.innerHTML = "Correct"
    input.value = ""
    } else {
      result.innerHTML = "Wrong"
    }
});

skip.addEventListener("click", function(event) {
    flagUrl = getRandomFlagUrl("shiny", 64);
    imgElement.src = flagUrl;
    console.log(randomCode)
    input.value = ""
    result.innerHTML = ""
});

reveal.addEventListener("click", function(event) {
  result.innerHTML = randomName
});

