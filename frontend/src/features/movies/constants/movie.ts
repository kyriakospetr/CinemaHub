export const MOVIE_CATEGORIES = ['ACTION', 'COMEDY', 'DRAMA', 'HORROR', 'THRILLER'] as const;

export type MovieCategory = (typeof MOVIE_CATEGORIES)[number];

export const CATEGORY_LABEL: Record<MovieCategory, string> = {
    ACTION: 'Action',
    COMEDY: 'Comedy',
    DRAMA: 'Drama',
    HORROR: 'Horror',
    THRILLER: 'Thriller',
};

export const CATEGORY_BADGE: Record<MovieCategory, string> = {
    ACTION: 'bg-primary-fixed text-on-primary-fixed',
    COMEDY: 'bg-tertiary-fixed text-on-tertiary-fixed',
    DRAMA: 'bg-secondary-container text-on-secondary-container',
    HORROR: 'bg-inverse-surface text-inverse-on-surface',
    THRILLER: 'bg-surface-container-high text-on-surface',
};
