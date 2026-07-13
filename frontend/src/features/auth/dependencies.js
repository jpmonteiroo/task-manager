import { createHttpAuthGateway } from "./infrastructure/httpAuthGateway";
import { makeLogin } from "./useCases/login";
import { makeLogout } from "./useCases/logout";
import { makeRegister } from "./useCases/register";
import { makeRestoreSession } from "./useCases/restoreSession";

export function createAuthDependencies({ httpClient, sessionStorage }) {
  const authDependencies = {
    gateway: createHttpAuthGateway(httpClient),
    sessionStorage,
  };

  return {
    login: makeLogin(authDependencies),
    register: makeRegister(authDependencies),
    logout: makeLogout(authDependencies),
    restoreSession: makeRestoreSession(authDependencies),
  };
}
