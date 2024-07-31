import ApiException from "../exceptions/api.exception.js";

export default function (err, req, res, next) {
  console.log(err);
  if (err instanceof ApiException) {
    return res
      .status(err.status)
      .json({ message: err.message, errors: err.errors });
  }

  return res
    .status(500)
    .json({ message: err?.message ? err.message : "Internal server error" });
}
