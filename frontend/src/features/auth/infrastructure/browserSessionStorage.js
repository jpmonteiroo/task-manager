  const TOKEN_KEY = "@tech_tasks_token";
const USER_KEY = "@tech_tasks_user";

export const browserSessionStorage = {
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  getUser() {
    const storedUser = localStorage.getItem(USER_KEY);

    if (!storedUser) return null;

    try {
      return JSON.parse(storedUser);
    } catch {
      this.clear();
      return null;
    }
  },

  saveSession({ token, user }) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
