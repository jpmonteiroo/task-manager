export function makeRegister({ gateway, sessionStorage }) {
  return async function register(user) {
    const session = await gateway.register(user);
    sessionStorage.saveSession(session);
    return session;
  };
}
