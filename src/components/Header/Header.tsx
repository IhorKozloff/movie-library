import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconSVG } from 'Utils';
import { useAppSelector } from 'store';
import { Authentication, MenuButton, Navigation, SearchBar, ThemeSwitcher } from './index';
import { AuthWrapper, Brand, ButtonLink, HeaderContent, HeaderSection, HeaderTop, Hero, LibraryTabs } from './Header.styled';

export const Header = () => {
    const { pageStatus, theme } = useAppSelector(state => state.userTheme);
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(open => !open);

    return (
        <HeaderSection data-theme={theme}>
            <HeaderContent>
                <HeaderTop>
                    <Brand to="/">
                        <IconSVG id="header-logo-icon" aria-hidden="true" />
                        Movie Guide Hub
                    </Brand>
                    <Navigation />
                    <MenuButton onBtnClick={toggleMenu} activeStatus={menuOpen} />
                    <AuthWrapper id="header-account-menu" data-open={menuOpen}>
                        <div className="menu-close">
                            <MenuButton onBtnClick={toggleMenu} activeStatus={menuOpen} />
                        </div>
                        <Authentication />
                        <ThemeSwitcher />
                        <Link className="mobile-about" to="/about">About us</Link>
                    </AuthWrapper>
                </HeaderTop>

                {pageStatus === 'home' && (
                    <Hero>
                        <h1>Find your next favorite movie.</h1>
                        <p>Discover · Explore · Collect</p>
                        <SearchBar />
                    </Hero>
                )}

                {pageStatus === 'library' && (
                    <LibraryTabs aria-label="Library sections">
                        <ButtonLink to="/library/watch">Watch</ButtonLink>
                        <ButtonLink to="/library/queue">Queue</ButtonLink>
                    </LibraryTabs>
                )}
            </HeaderContent>
        </HeaderSection>
    );
};
