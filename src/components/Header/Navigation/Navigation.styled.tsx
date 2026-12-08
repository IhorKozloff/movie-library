import styled from '@emotion/styled';
import { NavLink } from 'react-router-dom';

export const NavigationLink = styled(NavLink)`
    position: relative;
    display: block;
    padding: 9px 2px;
    color: var(--header-text);
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    text-decoration: none;
    transition: color var(--header-motion);

    &:hover, &.active {
        color: var(--header-accent);
    }

    &.active::after {
        content: '';
        position: absolute;
        inset: auto 2px 2px;
        height: 2px;
        border-radius: 2px;
        background: currentColor;
    }
`;
