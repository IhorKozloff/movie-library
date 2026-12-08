import { setTheme} from '../../../store/Slices/ThemeSlice';
import { IconSVG } from 'Utils/Icons';
import { useAppSelector, useAppDispatch } from 'store';
import { ThemeType } from 'Interfaces/theme-interfaces';

export const ThemeSwitcher = () => {
    const status  = useAppSelector((state) => state.userTheme.theme);
    const dispatch = useAppDispatch();

    const setThemeHandler = (themeOption: ThemeType)  => {
        dispatch(setTheme(themeOption));
    };

    return(
        <div className="theme-switcher flex">
            {status === 'light' && <button className="theme-switcher__button" type="button" name="setLightTheme" aria-label="Switch to dark theme" onClick={() => setThemeHandler('dark')}>
                <IconSVG className="theme-switcher__icon" id={'icon-light-theme'} aria-hidden="true"/>
            </button>}
            
            {status === 'dark' && <button className="theme-switcher__button" type="button" name="setDarkTheme" aria-label="Switch to light theme" onClick={() => setThemeHandler('light')}>
                <IconSVG className="theme-switcher__icon" id={'icon-dark-theme'} aria-hidden="true"/>
            </button>}
        </div>

    );
};
