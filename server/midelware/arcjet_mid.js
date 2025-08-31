import aj from '../config/arcjet.js';

const arcjetMiddleware = async(req, res, next) => {
    try 
    {
        const result = await aj.protect(req,{requested : 1});
        if (result.isDenied()) {
           if (result.reason.isRateLimit()) return res.status(429).json({ error: "Rate limit exceeded" });
           if (result.reason.isBot()) return res.status(403).json({ error: "Bot access denied" });
           return res.status(403).json({ error: "Access denied" });
        }
        next()
    }catch (error) {
        console.error("Arcjet Middleware Error:", error);
        next(error);
    }
}
export default arcjetMiddleware;    