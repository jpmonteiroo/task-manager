export const projectKeys = {
  all: ["projects"],
  lists: () => [...projectKeys.all, "list"],
  detail: (id) => [...projectKeys.all, "detail", id],
};
