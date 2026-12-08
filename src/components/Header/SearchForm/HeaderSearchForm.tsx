import { Formik } from 'formik';
import { IconSVG } from 'Utils/Icons';
import { SearchForm, SearchFormTextArea, SearchSubmit } from './HeaderSearchForm.styled';

interface IProps {
    setQueryMovie: (movie: string) => void;
}

export const HeaderSearchForm = ({ setQueryMovie }: IProps) => (
    <Formik initialValues={{ movie: '' }} onSubmit={({ movie }, actions) => {
        if (movie.trim() === '') {
            return;
        }

        setQueryMovie(movie);
        actions.resetForm();
    }}>
        <SearchForm role="search">
            <IconSVG id="search-icon" aria-hidden="true" />
            <SearchFormTextArea type="text" name="movie" placeholder="Search for a movie..." aria-label="Search for a movie" />
            <SearchSubmit type="submit">Search</SearchSubmit>
        </SearchForm>
    </Formik>
);
