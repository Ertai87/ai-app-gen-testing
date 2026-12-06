import { randomInt, randomUUID } from "node:crypto";

const firstNames = [
  "Avery",
  "Cameron",
  "Dakota",
  "Emerson",
  "Finley",
  "Harper",
  "Jordan",
  "Morgan",
  "Parker",
  "Quinn",
  "Reese",
  "Riley",
  "Rowan",
  "Sawyer",
  "Skyler",
  "Taylor",
  "Blake",
  "Casey",
  "Drew",
  "Jamie",
];

const lastNames = [
  "Bennett",
  "Brooks",
  "Carter",
  "Collins",
  "Cooper",
  "Ellis",
  "Foster",
  "Hayes",
  "Morgan",
  "Perry",
  "Reed",
  "Rivera",
  "Ross",
  "Sullivan",
  "Turner",
  "Bailey",
  "Gray",
  "Kelly",
  "Murphy",
  "Parker",
];

const streets = [
  "Oak Street",
  "Maple Avenue",
  "Cedar Road",
  "Pine Lane",
  "Willow Drive",
  "Lake Street",
  "Hillcrest Way",
  "Sunset Boulevard",
  "Park Avenue",
  "Meadow Court",
];

const cities = [
  "Columbus",
  "Cleveland",
  "Cincinnati",
  "Dayton",
  "Toledo",
  "Akron",
  "Dublin",
  "Athens",
  "Canton",
  "Lima",
];

export type User = {
  account_id: string;
  name: string;
  address: string;
};

function choose(values: readonly string[]): string {
  return values[randomInt(values.length)];
}

function createSeedUser(): User {
  const streetNumber = randomInt(1, 10000);
  const postalCode = randomInt(10000, 100000);

  return {
    account_id: randomUUID(),
    name: `${choose(firstNames)} ${choose(lastNames)}`,
    address: `${streetNumber} ${choose(streets)}, ${choose(cities)}, OH ${postalCode}`,
  };
}

export function createSeedUsers(): User[] {
  return Array.from({ length: 50 }, createSeedUser);
}
