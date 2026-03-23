import { Article } from "../models/articles.model.js";

// 1. Créer un article (déjà fait, mais inclus pour cohérence)
export const enregistrerArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json({ message: "Article enregistré", article });
  } catch (error) {
    res.status(400).json({ message: "Erreur de création", error: error.message });
  }
};

// 2. Lire TOUS les articles (avec filtres optionnels)
export const obtenirArticles = async (req, res) => {
  try {
    const { categorie, auteur } = req.query;
    let filtre = {};
    if (categorie) filtre.categorie = categorie;
    if (auteur) filtre.auteur = auteur;

    const articles = await Article.find(filtre);
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// 3. Lire UN article par son ID
export const obtenirArticleParId = async (req, res) => {
  try {
    const article = await Article.findOne({ id: req.params.id });
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ message: "Erreur", error: error.message });
  }
};

// 4. Modifier un article
export const modifierArticle = async (req, res) => {
  try {
    const article = await Article.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json({ message: "Article mis à jour", article });
  } catch (error) {
    res.status(400).json({ message: "Erreur lors de la mise à jour", error: error.message });
  }
};

// 5. Supprimer un article
export const supprimerArticle = async (req, res) => {
  try {
    const article = await Article.findOneAndDelete({ id: req.params.id });
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json({ message: "Article supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur", error: error.message });
  }
};
