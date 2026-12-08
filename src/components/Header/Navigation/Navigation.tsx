import { NavigationLink } from './Navigation.styled';

export const Navigation = () => (
    <nav aria-label="Main navigation">
        <ul className="flex items-center gap-5">
            <li><NavigationLink to="/" end>Home</NavigationLink></li>
            <li><NavigationLink to="/library">My Library</NavigationLink></li>
        </ul>
    </nav>
);
