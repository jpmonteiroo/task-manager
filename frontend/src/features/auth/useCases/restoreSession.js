export function makeRestoreSession({ sessionStorage }) {
  return function restoreSession() {
    return sessionStorage.getUser();
  };
}
