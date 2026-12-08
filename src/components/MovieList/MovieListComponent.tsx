import React from 'react';
import { MovieCard } from 'components';
import { MovieGrid, MovieListItem } from 'components/MovieList/MovieListComponent.styled';
import { Link } from 'react-router-dom';
import { releaseDateConverter, genreСonverter, posterGuard, voteConverter } from 'Utils';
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
    }
}
export const MovieListComponent = ({data, state}:IProps) => {

    const status  = useAppSelector((state) => state.userTheme.theme);

    return (
        <MovieGrid className="movie-grid mb-10">
            {data.map(({poster_path, title, genre_ids, release_date, vote_average, id}) => {
                return (

                    <MovieListItem  
                        key={id} 
                        themeStyle={status}
                        className="group cursor-pointer hover:drop-shadow-md"
                    >
                        <Link 
                            to={`/movies/${id}`} 
                            state={state}
                            className="no-underline text-black block"
                        >
                            <MovieCard 
                                poster={posterGuard(poster_path, 'small')} 
                                title={title} 
                                genre={genreСonverter(genre_ids)} 
                                releaseDate={release_date ? releaseDateConverter(release_date) : 'release date unknown'} 
                                vote_average={voteConverter(vote_average)} 
                            />
                        </Link>
                    
                    </MovieListItem>
                    
                );
            })}
        </MovieGrid>
    );
};
//poster_path !== null ? `https://image.tmdb.org/t/p/original${poster_path}` : `${onNoPoster}`
