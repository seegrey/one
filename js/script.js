'use strict';

let numberOfFilms = prompt('How many film you watched?');
let film;
let grade;

const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
};

if (personalMovieDB.count > 0 && personalMovieDB.count <= 10) {
  alert('Little');
} else if (personalMovieDB.count > 10 && personalMovieDB.count <= 30) {
  alert('better');
} else if (personalMovieDB.count > 30) {
  alert('top');
} else {
  alert('error');
}

for (let i = 1; i <= 2; i++) {
  film = prompt('Last film?', '');
  grade = prompt('Grade?', '');
  if (film != null && grade != null && film.trim() != '' && grade.trim() != '' && film.length <= 50 && Boolean(grade)) {
    personalMovieDB.movies[film] = grade;
  } else {
    i--;
  }
}

console.log(personalMovieDB);
