export function createHttpAuthGateway(httpClient) {
  return {
    async login(credentials) {
      const { data } = await httpClient.post("/login", credentials);
      return data;
    },

    async register(user) {
      const { data } = await httpClient.post("/signup", { user });
      return data;
    },
  };
}
