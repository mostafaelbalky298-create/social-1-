import { NextFunction , Request , Response } from "express";
import { cacheProvider } from "./init";


export function withCache(ttl: number = 3600) {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        try {
            const key = `${req.method}:${req.originalUrl}`;

            const cached = await cacheProvider.get(key);

            if (cached) {
                res.setHeader("X-Cache", "HIT");
                res.json(JSON.parse(cached));
                return;
            }

            const originalJson = res.json.bind(res);

            res.json = ((body: any) => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    cacheProvider
                        .set(key, JSON.stringify(body), ttl)
                        .catch((error) => {
                            console.error("Cache set error:", error);
                        });

                    res.setHeader("X-Cache", "MISS");
                }

                return originalJson(body);
            }) as Response["json"];

            next();

        } catch (error) {
            next(error);
        }
    };
}