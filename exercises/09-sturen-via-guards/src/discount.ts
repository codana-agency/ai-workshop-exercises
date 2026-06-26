// EXERCISE: deze functie gebruikt `any` en heeft (nog) geen tests. Een
// aangescherpte guard (strengere lint + een testdrempel/CI-stap) zou dit soort
// ongedekt, los getypeerd gedrag tegenhouden.

export function calculateDiscount(price: any, percent: any): any {
  return price - (price * percent) / 100;
}
