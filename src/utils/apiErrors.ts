interface ApiErrors {
  badRequest: (message: string) => Response;
  unauthorized: (message: string) => Response;
  forbidden: (message: string) => Response;
}

interface Response {
  message: string;
}

export const apiErrors: ApiErrors = {
  badRequest: (message) => ({
    message,
    status: 400,
  }),
  unauthorized: (message) => ({
    message,
    status: 401,
  }),
  forbidden: (message) => ({
    message,
    status: 403,
  }),
};
