const destinations = [];
const numberOfDestinations = prompt(`Enter the number of destination : `);

for (let i = 0; i < numberOfDestinations; i++) {
  const place = prompt(`Enter destination ${i + 1}:`);
  if (place) {
    destinations.push(place.trim());
  }
}

const totalBudget = Number(prompt("\nEnter your total travel budget (in ₹):"));

let tripType = '';
if (totalBudget < 10000) {
  tripType = "Plan a short domestic trip.";
} else if (totalBudget <= 50000) {
  tripType = "You can plan a long domestic trip.";
} else {
  tripType = "International trip possible!";
}

const travelDays = Number(prompt("Enter number of travel days:"));
let daysMessage = '';

if (travelDays < 3) {
  daysMessage = "Weekend Getaway.";
} else if (travelDays <= 7) {
  daysMessage = "Perfect Holiday Trip.";
} else {
  daysMessage = "Extended Vacation.";
}

const suggestHotel = (budget, days) => {
  const perDayBudget = budget / days;

  if (perDayBudget < 2000) {
    return "Budget Hotels.";
  } else if (perDayBudget <= 5000) {
    return "Mid-range Hotels.";
  } else {
    return "Luxury Hotels.";
  }
};

const hotelSuggestion = suggestHotel(totalBudget, travelDays);

console.log("\n========== Travel Summary ==========");
console.log(`Destinations Entered: [${destinations.join(', ')}]`);
console.log(`Total Budget: ₹${totalBudget.toLocaleString()}`);
console.log(`Days Planned: ${travelDays}`);
console.log(`Trip Type: ${daysMessage}`);
console.log(`Hotel Suggestion: ${hotelSuggestion}`);
console.log(`Travel Summary: ${tripType}`);
console.log("====================================");
