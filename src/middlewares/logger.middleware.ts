import { type Request, type Response } from "express";
import * as fs from 'fs';

export const logger = (req: Request, res: Response, next: () => void) => {
    const start = process.hrtime.bigint();

    res.on('finish', () => {
        const end = process.hrtime.bigint();
        const duration = Number(end - start) / 1e6; // Convert to milliseconds
        const date = new Date().toLocaleString();
    
        const logMessage = `[${date}] - ${req.ip} | ${res.statusCode} ${req.method} ${req.url} - ${duration.toFixed(2)}ms`;
    
        // Check if the logs directory exists, if not create it
        if (!fs.existsSync('./logs')) {
            fs.mkdirSync('./logs');
        }
        
        // Append the log message to the daily log file
        fs.appendFileSync(`./logs/server-${new Date().toISOString().split('T')[0]}.log`, `${logMessage}\n`);
        
        // Also log to the console
        console.log(logMessage);
    });
    next();
}