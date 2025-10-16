import { Request, Response, NextFunction } from "express";

const heroPopularMovies = [
  {
    id: 1,
    name: "The Witcher",
    description:
      "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    year: 2019,
    rating: 8.1,
    imgUrl:
      "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p17580215_b_v13_ab.jpg",
  },
  {
    id: 2,
    name: "Oppenheimer",
    description:
      "A dramatization of the life story of J. Robert Oppenheimer, the physicist who had a large hand in the development of the atomic bombs that brought an end to World War II.",
    year: 2023,
    rating: 8.3,
    imgUrl:
      "https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_.jpg",
  },
  {
    id: 3,
    name: "Bullet Train",
    description:
      "Five assassins aboard a swiftly-moving bullet train find out that their missions have something in common.",
    year: 2022,
    rating: 7.3,
    imgUrl:
      "https://upload.wikimedia.org/wikipedia/ru/9/90/Bullet_Train_%28poster%29.jpg",
  },
  {
    id: 4,
    name: "Venom",
    description:
      "A failed reporter is bonded to an alien entity, one of many symbiotes who have invaded Earth. But the being takes a liking to Earth and decides to protect it..",
    year: 2018,
    rating: 6.6,
    imgUrl:
      "https://m.media-amazon.com/images/M/MV5BNTYwMDg5MDItNjhmZi00NmVmLThjNWItMmNkMjVkMWRhNzI2XkEyXkFqcGc@._V1_.jpg",
  },
];

const getMovies = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json(heroPopularMovies);
  } catch (error) {
    next(error);
  }
};

export default { getMovies };
