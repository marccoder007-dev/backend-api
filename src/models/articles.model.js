import mongoose, { Schema } from "mongoose";

const articleSchema = new Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true, // IMPORTANT : pour éviter deux articles avec le même ID
    },
    titre: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      minLength: 10,
      maxLength: 50,
    },
    contenu: {
      type: String,
      required: true,
      trim: true,
      maxLength: 100
    },
    auteur: {
      type: String,
      required: true,
      minLength: 10,
      maxLength: 50
    },
    categorie: {
      type: String,
      required: true,
      maxLength: 10
    },
    tag: {
      type: String,
      required: false,
      maxLength: 5
    }
  },
  {
    timestamps: true // Ajoute automatiquement createdAt et updatedAt
  }
);

export const Article = mongoose.model("Article", articleSchema);