import styled from '@emotion/styled';
import { Link, NavLink } from 'react-router-dom';

export const HeaderSection = styled.header`
    --header-text: #fcf6f1;
    --header-accent: var(--gold-button-background);
    --header-muted-gold: #d8b198;
    --header-motion: 250ms ease;
    --header-end: rgba(16, 9, 13, 0.76);
    --header-edge: #351823;

    &[data-theme='light'] {
        --header-end: rgba(82, 56, 72, 0.36);
        --header-edge: #ddcfda;
    }

    color: var(--header-text);
    background:
        linear-gradient(to bottom, transparent 70%, var(--header-end)),
        radial-gradient(ellipse at 50% 46%, rgba(225, 139, 100, 0.12), transparent 65%),
        linear-gradient(115deg, #130F17, #49202C, #171219);
    border-bottom: 1px solid var(--header-edge);
    transition: border-color var(--header-motion);

    & :is(a, button):focus-visible {
        outline: 2px solid var(--header-accent);
        outline-offset: 3px;
    }

    @media (prefers-reduced-motion: reduce) {
        --header-motion: 0ms;
    }
`;

export const HeaderContent = styled.div`
    width: calc(100% - 32px);
    max-width: 1200px;
    margin-inline: auto;
`;

export const HeaderTop = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
    padding-block: 16px;
    border-bottom: 1px solid rgba(255, 240, 232, 0.13);

    > nav {
        grid-column: 1 / -1;
        grid-row: 2;
        justify-self: center;
    }

    @media (min-width: 768px) {
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        gap: 20px;

        > nav {
            grid-column: auto;
            grid-row: auto;
        }
    }
`;

export const Brand = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-self: start;
    gap: 10px;
    color: var(--header-text);
    font-size: clamp(16px, 2.1vw, 21px);
    font-weight: 700;
    line-height: 1.2;
    text-decoration: none;
    transition: color var(--header-motion);

    &:hover {
        color: var(--header-accent);
    }

    svg {
        width: 25px;
        height: 25px;
        flex: none;
    }

    svg path {
        fill: var(--header-accent);
    }
`;

export const AuthWrapper = styled.div`
    display: none;

    @media (max-width: 767px) {
        &[data-open='true'] {
            position: fixed;
            z-index: 10;
            inset: 0 0 0 auto;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            width: min(290px, 90vw);
            padding: 20px;
            overflow: auto;
            border-left: 1px solid rgba(229, 165, 106, 0.3);
            background: linear-gradient(150deg, #261820, #161118);
            box-shadow: -10px 0 36px rgba(0, 0, 0, 0.25);
        }
    }

    .menu-close {
        align-self: flex-end;
    }

    .mobile-about {
        color: var(--header-text);
        font-size: 14px;
        text-decoration: none;
        transition: color var(--header-motion);
    }

    .mobile-about:hover {
        color: var(--header-accent);
    }

    @media (min-width: 768px) {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 12px;
        min-width: 0;

        .menu-close, .mobile-about {
            display: none;
        }
    }

    .theme-switcher__button {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        border: 1px solid rgba(255, 240, 232, 0.19);
        color: var(--header-text);
        background: transparent;
        cursor: pointer;
        transition: border-color var(--header-motion), color var(--header-motion);
    }

    .theme-switcher__button:hover {
        border-color: var(--header-accent);
        color: var(--header-accent);
    }

    .theme-switcher__icon {
        width: 17px;
        height: 17px;
        fill: currentColor;
    }
`;

export const Hero = styled.div`
    padding: 30px 0 36px;
    text-align: center;

    h1 {
        margin: 0;
        font-size: clamp(27px, 4.4vw, 42px);
        line-height: 1.12;
        font-weight: 700;
        letter-spacing: -0.035em;
    }

    p {
        margin: 10px 0 21px;
        color: var(--header-muted-gold);
        font-size: 14px;
        letter-spacing: 0.045em;
    }

    @media (min-width: 768px) {
        padding: 32px 0 40px;
    }
`;

export const LibraryTabs = styled.nav`
    display: flex;
    justify-content: center;
    gap: 12px;
    padding-block: 44px 72px;
`;

export const ButtonLink = styled(NavLink)`
    padding: 10px 22px;
    border: 1px solid rgba(229, 165, 106, 0.42);
    border-radius: 8px;
    color: var(--header-text);
    text-decoration: none;
    transition: background-color var(--header-motion), color var(--header-motion);

    &:hover, &.active {
        background-color: rgba(229, 165, 106, 0.13);
        color: var(--header-accent);
    }
`;
