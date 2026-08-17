const USERS_KEY = 'novamarket-users';

const readUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
  catch { return []; }
};

const normalize = (value) => value.trim().toLowerCase();

export function registerLocalUser(details) {
  const users = readUsers();
  if (users.some((user) => normalize(user.email) === normalize(details.email))) throw new Error('EMAIL_EXISTS');
  if (users.some((user) => normalize(user.username) === normalize(details.username))) throw new Error('USERNAME_EXISTS');
  const user = { id: Date.now(), firstName: details.firstName.trim(), lastName: details.lastName.trim(), email: normalize(details.email), username: details.username.trim(), password: details.password };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  return { ...user, password: undefined };
}

export function authenticateLocalUser(identifier, password) {
  const normalizedIdentifier = normalize(identifier);
  const user = readUsers().find((item) => normalize(item.username) === normalizedIdentifier || normalize(item.email) === normalizedIdentifier);
  if (!user) return null;
  if (user.password !== password) throw new Error('INVALID_LOCAL_CREDENTIALS');
  return { token: `local-${user.id}-${Date.now()}`, user: { firstName: user.firstName, lastName: user.lastName, email: user.email, username: user.username } };
}
