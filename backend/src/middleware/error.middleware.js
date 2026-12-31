import { STATUS_CODES } from "node:http";

export default (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  if (err.code === "23503") {
    statusCode = 404;
    message = "Referenced resource does not exist";
  }

  if (err.code === "23505") {
    statusCode = 409; // Conflict
    message = "Resource already exists";
    if (err.constraint === "users_username_key") message = "An account with that username already exists";
  }

  if (err.name === "ZodError") {
    statusCode = 400;
    message = err.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join(", ");
  } else if (statusCode === 500) {
    console.error(err);
    message = "Internal Server Error";
  }

  //   let error = "Internal Server Error";

  //   if (statusCode === 404) {
  //     error = "Not Found";
  //   } else if (statusCode === 400) {
  //     error = "Bad Request";
  //   }

  res.status(statusCode).json({
    message: message,
    error: STATUS_CODES[statusCode],
    statusCode,
  });
};
