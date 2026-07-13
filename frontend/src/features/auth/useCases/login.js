export function makeLogin({ gateway, sessionStorage }) {
  return async function login(credentials) {
    const session = await gateway.login(credentials);
    sessionStorage.saveSession(session);
    return session;
  };
}
