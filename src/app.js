import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import articleRoutes from "./routes/article.route.js";

const app = express();

app.use(express.json());

// --- CONFIGURATION SWAGGER ---
// Remplace "apis: ..." par "openapi" directement pour tester
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Blog - INF222",
      version: "1.0.0",
    },
    paths: {
      "/api/articles": {
        get: {
          summary: "Récupérer les articles",
          responses: { 200: { description: "Succès" } }
        }
      }
    }
  },
  apis: [], // On laisse vide pour tester
};


const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
// -----------------------------

app.use("/api/articles", articleRoutes);

export default app;
