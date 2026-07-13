export function makeLogout({ sessionStorage }) {
  return function logout() {
    sessionStorage.clear();
  };
}
