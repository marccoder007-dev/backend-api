import { Router } from "express";
import {
  enregistrerArticle, obtenirArticles, obtenirArticleParId,
  modifierArticle, supprimerArticle
} from "../controllers/articles.controller.js";

const router = Router();

/**
 * @swagger
 * /api/articles:
 *   post:
 *     summary: Créer un nouvel article
 *     tags: [Articles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id: { type: number }
 *               titre: { type: string }
 *               contenu: { type: string }
 *               auteur: { type: string }
 *               categorie: { type: string }
 *     responses:
 *       201:
 *         description: Article créé avec succès
 */
router.post("/", enregistrerArticle);

/**
 * @swagger
 * /api/articles:
 *   get:
 *     summary: Récupérer tous les articles
 *     tags: [Articles]
 *     responses:
 *       200:
 *         description: Liste des articles
 */
router.get("/", obtenirArticles);

/**
 * @swagger
 * /api/articles/{id}:
 *   get:
 *     summary: Récupérer un article par son ID
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Détails de l'article
 */
router.get("/:id", obtenirArticleParId);

/**
 * @swagger
 * /api/articles/{id}:
 *   put:
 *     summary: Modifier un article
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Article mis à jour
 */
router.put("/:id", modifierArticle);

/**
 * @swagger
 * /api/articles/{id}:
 *   delete:
 *     summary: Supprimer un article
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Article supprimé
 */
router.delete("/:id", supprimerArticle);

export default router;