import { MovieCard } from '../MovieCard/MovieCard';
import { CardLink } from '../MovieCard/MovieCard.styled';
import { MovieGrid, MovieListItem } from './MovieListComponent.styled';
import { releaseDateConverter, genreСonverter, posterGuard } from 'Utils';
import { useAppSelector } from 'store';
import { CustomTopMovie } from 'Interfaces';

interface IProps {
    data: CustomTopMovie[];
    state: {
        from: {
            hash: string;
            key: string;
            pathname: string;
            search: string;
            state?: any;
        };
    };
}

export const MovieListComponent = ({ data, state }: IProps) => {
    const theme = useAppSelector((store) => store.userTheme.theme);

    return (
        <MovieGrid className="movie-grid mb-10">
            {data.map(({ poster_path, title, genre_ids, release_date, vote_average, id }) => (
                <MovieListItem key={id}>
                    <CardLink to={`/movies/${id}`} state={state} data-theme={theme}>
                        <MovieCard
                            poster={posterGuard(poster_path, 'small', 'w780')}
                            posterSrcSet={poster_path
                                ? `${posterGuard(poster_path, 'small', 'w500')} 500w, ${posterGuard(poster_path, 'small', 'w780')} 780w`
                                : undefined}
                            title={title}
                            genre={genreСonverter(genre_ids)}
                            releaseYear={release_date ? releaseDateConverter(release_date) : 'N/A'}
                            voteAverage={vote_average}
                        />
                    </CardLink>
                </MovieListItem>
            ))}
        </MovieGrid>
    );
};
