import styled from '@emotion/styled';
import { ThemeType } from 'Interfaces/theme-interfaces';
import abstractWaves from 'images/abstract-waves.svg';

interface IProps {
    backgroundTheme: ThemeType;
}

export const Section = styled.section<IProps>`
    --page-text: ${({ backgroundTheme }) => backgroundTheme === 'light' ? '#211b24' : '#f5f0f3'};
    --light-background-opacity: ${({ backgroundTheme }) => backgroundTheme === 'light' ? 1 : 0};

    position: relative;
    isolation: isolate;
    flex: 1;
    color: var(--page-text);
    background:
        radial-gradient(ellipse 820px 540px at 12% 0%, #541526 0%, transparent 82%),
        radial-gradient(ellipse 950px 670px at 100% 420px, #29121d 0%, transparent 86%),
        var(--cinema-background);
    transition: color var(--theme-transition);
    padding-top: 20px;
    padding-bottom: 40px;

    &::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background: var(--waves-background) url("${abstractWaves}") center top / max(100%, 900px) auto no-repeat;
        opacity: var(--light-background-opacity);
        transition: opacity var(--theme-transition);
    }

    @media (prefers-reduced-motion: reduce) {
        --theme-transition: 0ms;
    }
    
    @media screen and (min-width: 768px) {
        padding-top: 60px;
        padding-bottom: 50px;
    }
`;

export const Container = styled.div`

    margin: 0 auto;
    width: 100%;
    &.header-container {
        background: none;
    }

    @media (min-width: 320px) {
        width: 280px;
    }
    @media (min-width: 768px) {
        width: 620px;
    }
    @media (min-width: 1024px) {
        width: 882px;
    }

    &:has(> .movie-grid) {
        width: calc(100% - 32px);
        max-width: 1200px;
    }
`;
