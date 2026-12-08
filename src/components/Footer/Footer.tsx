import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { useAppSelector } from 'store';
import { IconSVG } from 'Utils/Icons';

const Footer = styled.footer`
    --footer-accent: #e5a56a;
    --footer-edge: #3d2631;
    --footer-tint: rgba(16, 9, 13, 0.64);

    &[data-theme='light'] {
        --footer-edge: #ddcfda;
        --footer-tint: rgba(92, 62, 78, 0.30);
    }

    color: #ded0d8;
    background:
        linear-gradient(to bottom, var(--footer-tint), transparent 70%),
        linear-gradient(115deg, #130f17, #35202b, #171219);
    border-top: 1px solid var(--footer-edge);
    transition: border-color 250ms ease;

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

const FooterContent = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    width: calc(100% - 32px);
    max-width: 1200px;
    margin-inline: auto;
    padding-block: 24px;
    font-size: 13px;

    @media (min-width: 768px) {
        flex-direction: row;
        flex-wrap: wrap;
    }
`;

const FooterBrand = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 9px;
    color: #fcf6f1;
    font-size: 16px;
    font-weight: 700;
    text-decoration: none;
    transition: color 250ms ease;

    &:hover {
        color: var(--footer-accent);
    }

    &:focus-visible {
        outline: 2px solid var(--footer-accent);
        outline-offset: 4px;
    }

    svg {
        width: 21px;
        height: 21px;
    }

    svg path {
        fill: var(--footer-accent);
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

const Author = styled.span`
    color: var(--footer-accent);
`;

export const FooterSection = () => {
    const theme = useAppSelector(state => state.userTheme.theme);

    return (
        <Footer data-theme={theme}>
            <FooterContent>
                <FooterBrand to="/">
                    <IconSVG id="header-logo-icon" aria-hidden="true" />
                    Movie Guide Hub
                </FooterBrand>
                <p>© 2022 Movie Guide Hub. All rights reserved.</p>
                <p>Developed by <Author>Ihor Kozlov</Author></p>
            </FooterContent>
        </Footer>
    );
};
