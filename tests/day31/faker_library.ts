import { faker } from "@faker-js/faker";
import { DateTime } from "luxon";

console.log(faker.person.fullName());
console.log(faker.person.lastName());
console.log(faker.person.zodiacSign());

console.log(faker.date.recent());
console.log(faker.animal.bird());
console.log(faker.number.int({min: 0, max: 100}));
console.log(faker.finance.accountNumber());

console.log(DateTime.now());
console.log(DateTime.now().toFormat('yyyy-MM-dd'));






