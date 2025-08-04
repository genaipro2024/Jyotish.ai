const sessionMap = new Map();

export const getSession = (user) => {
  if (!sessionMap.has(user)) {
    sessionMap.set(user, {});
  }
  return sessionMap.get(user);
};

export const setSession = (user, data) => {
  sessionMap.set(user, data);
};

export const clearSession = (user) => {
  sessionMap.delete(user);
};
