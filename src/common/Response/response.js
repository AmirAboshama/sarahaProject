export const globalHandleFunction = (error, req, res, next) => {
  return process.env.NODE_ENV == "dev"
    ? res
      .status(error.cause?.statusCode ?? 500)
      .json({ errMsg: error.message, error, stack: error.stack })
    : res
      .status(error.cause?.statusCode ?? 500)
      .json({ errMsg: error.message || 'some Thing Went Error', error, stack: error.stack })
}
/////////////////////////////////////successResponse////////////////////////
export function successResponse({ res, statusCode = 200, message = "Successfully", data }) {
  return res.status(statusCode).json({
    status: "success",
    message: message,
    data: data,
  });
}
////////////////////////notFoundPage//////////////////////
export function notFoundPage(msg ) {
  throw new Error(msg, { cause: { statusCode: 404 } })
}
/////////////////////////////////conflictException////////////////////////////
export function conflictException( msg ) {
  const error = new Error(msg);
  error.statusCode = 401;
  return error;
}
/////////////////////////////////unauthourizedExeption////////////////////////////

export function unauthourizedExeption(msg) {
  const error = new Error(msg);
  error.statusCode = 401;
  return error;
}

export function forbidenExeption( msg ) {
  const error = new Error(msg);
  error.statusCode = 403;
  return error;
}
