import type { Request, Response, NextFunction } from 'express';

export interface HttpError extends Error {
    status?: number;
}

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
    const error: HttpError = new Error(`Not Found - ${req.originalUrl}`);
    error.status = 404;
    next(error);
};

export const globalErrorHandler = (
    err: HttpError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const statusCode = err.status || res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    
    res.json({
        message: err.message,
        // Only include stack trace in development
        stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
    });
};
