import { Request, Response, NextFunction } from "express";

const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error("Global Error Handler caught an error:");
  console.error(error.stack);

  if(res.headersSent){
    return next(error)
  }

  res.status(500).json({
    message: "An unexpected internal server error occurred."
  })

};


export default errorHandler