import express from "express";

import MoviesController from "../controllers/movies";

const router = express.Router();

router.get("/", MoviesController.getMovies);

export default router;
