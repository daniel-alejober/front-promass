let isRefreshing = false;
let queue: Array<(token: string) => void> = [];

export const RefreshControl = {
  getIsRefreshing: () => isRefreshing,

  setRefreshing: (value: boolean) => {
    isRefreshing = value;
  },

  addQueue: (cb: (token: string) => void) => {
    queue.push(cb);
  },

  resolveQueue: (token: string) => {
    queue.forEach((cb) => {
      cb(token);
    });

    queue = [];
  },

  clearQueue: () => {
    queue = [];
  },
};
