// EXERCISE: deze module bevat bewust ongewenst gedrag (any, console.log, losse
// gelijkheid, mutatie van module-state). De huidige guards laten dit allemaal
// door. Je opdracht is NIET om dit hier met de hand te poetsen of de agent via
// prompts bij te sturen, maar om de GUARDS aan te scherpen zodat de agent dit
// soort code niet meer kan binnenbrengen.

export interface User {
  id: number;
  name: string;
  email: string;
}

const users: any[] = [];

export function addUser(user: any): any {
  console.log('adding user', user);
  users.push(user);
  return user;
}

export function findUser(id: any): any {
  for (let i = 0; i < users.length; i++) {
    if (users[i].id == id) {
      return users[i];
    }
  }
  return null;
}

export function resetUsers(): void {
  users.length = 0;
}
