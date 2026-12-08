import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

export const CardLink = styled(Link)`
    --card-background: #21191f;
    --card-border: #3d2b36;
    --card-text: #f6eff3;
    --card-muted: #b4a5af;
    --card-rating: #f4aa54;
    --card-shadow: none;
    --card-motion: 275ms ease;

    &[data-theme='light'] {
        --card-background: #ffffff;
        --card-description-background: #E8E2DA;
        --card-border: #D4CCC1;
        --card-text: #20232C;
        --card-muted: #655E55;
        --card-rating: #c47c20;
        --card-shadow: 0 5px 18px rgba(45, 37, 31, 0.10);
        transition: box-shadow 250ms ease;

        @media (hover: hover) {
            &:hover {
                --card-shadow: 0 8px 24px rgba(45, 37, 31, 0.16);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            transition: none;
        }
    }

    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--card-border);
    border-radius: 14px;
    background-color: var(--card-background);
    box-shadow: var(--card-shadow);
    color: var(--card-text);
    text-decoration: none;

    &:focus-visible {
        outline: 2px solid var(--card-rating);
        outline-offset: 3px;
    }

    @media (hover: hover) {
        &:hover img {
            transform: scale(1.03);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        --card-motion: 0ms;

        &:hover img {
            transform: none;
        }
    }
`;

export const PosterFrame = styled.div`
    aspect-ratio: 4 / 5;
    overflow: hidden;
    flex: none;

    img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transition: transform var(--card-motion);
    }
`;

export const CardDescription = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 6px;
    padding: 16px;
    background-color: var(--card-description-background, transparent);
`;

export const MovieTitle = styled.h3`
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    min-height: 2.5em;
    overflow: hidden;
    overflow-wrap: anywhere;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.25;
    text-align: left;
`;

export const MovieGenres = styled.p`
    min-height: 1.4em;
    overflow: hidden;
    color: var(--card-muted);
    font-size: 13px;
    line-height: 1.4;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const CardFooter = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 4px 8px;
    margin-top: auto;
    padding-top: 6px;
    color: var(--card-muted);
    font-size: 13px;
`;

export const MovieRating = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
    color: var(--card-text);
    font-weight: 600;

    svg {
        color: var(--card-rating);
    }
`;
