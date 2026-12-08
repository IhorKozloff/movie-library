import { voteConverter } from 'Utils';
import {
    CardDescription,
    CardFooter,
    MovieGenres,
    MovieRating,
    MovieTitle,
    PosterFrame,
} from './MovieCard.styled';

// Matches the movie grid's breakpoints, 32px of outer space, 24px gaps and 2px card borders.
const posterSizes = '(min-width: 1232px) 382px, (min-width: 768px) calc((100vw - 86px) / 3), (min-width: 520px) calc((100vw - 60px) / 2), calc(100vw - 34px)';

interface IProps {
    poster: string;
    posterSrcSet?: string;
    title: string;
    genre: string;
    releaseYear: string;
    voteAverage?: number | null;
}

export const MovieCard = ({ poster, posterSrcSet, title, genre, releaseYear, voteAverage }: IProps) => {
    const genres = genre.split(', ').filter(Boolean).join(' · ');
    const rating = typeof voteAverage === 'number' && Number.isFinite(voteAverage) && voteAverage > 0
        ? voteConverter(voteAverage)
        : 'N/A';

    return (
        <>
            <PosterFrame>
                <img src={poster} srcSet={posterSrcSet} sizes={posterSrcSet ? posterSizes : undefined} loading="lazy" alt="" />
            </PosterFrame>
            <CardDescription>
                <MovieTitle>{title}</MovieTitle>
                <MovieGenres>{genres}</MovieGenres>
                <CardFooter>
                    <span>{releaseYear}</span>
                    <MovieRating aria-label={`Rating: ${rating}`}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8l-6.2 3.3L7 14.2 2 9.3l6.9-1z" />
                        </svg>
                        {rating}
                    </MovieRating>
                </CardFooter>
            </CardDescription>
        </>
    );
};
