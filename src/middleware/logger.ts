import { NextFunction, Request, Response } from "express";
import { env } from "../config/env";

const defaultLogger = (req: Request, res: Response, next: NextFunction) => {
    if (env.NODE_ENV === "development") {
        console.log({
            method: req.method,
            url: req.originalUrl,
            body: req.body,
            query: req.query,
            params: req.params,
        })
    }
    next();
};

export default defaultLogger;