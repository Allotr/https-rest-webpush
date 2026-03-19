require('dotenv').config();

import express from "express";
import { getLoadedEnvVariables } from "./utils/env-loader";
import { initializeWebPush } from "./notifications/web-push";
import { initializeGooglePassport } from "./auth/google-passport";
import { initializeCORS } from "./cors/cors-middleware";

const app = express();

// Create GraphQL HTTP server
// IMPORTANT: ENVIRONMENT VARIABLES ONLY ARE AVAILABLE HERE AND ON onExpressServerListen
initializeCORS(app);
initializeGooglePassport(app);
initializeWebPush(app);

const { HTTPS_PORT } = getLoadedEnvVariables();


app.listen(HTTPS_PORT, () => {
    // MongoDB Connection
    const { HTTPS_PORT } = getLoadedEnvVariables();

    console.log(`https-rest-webpush server running on port ${HTTPS_PORT}`);
});


