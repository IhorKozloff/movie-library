import styled from '@emotion/styled';
import { Form, Field } from 'formik';

export const SearchForm = styled(Form)`
    display: flex;
    align-items: center;
    gap: clamp(7px, 2vw, 12px);
    width: 100%;
    max-width: 600px;
    min-height: 50px;
    margin-inline: auto;
    padding: 4px 4px 4px 12px;
    border: 1px solid rgba(255, 240, 232, 0.25);
    border-radius: 11px;
    background: rgba(16, 10, 17, 0.55);
    transition: border-color var(--header-motion);

    &:focus-within {
        border-color: var(--header-accent);
    }

    svg {
        flex: none;
    }

    svg path {
        fill: var(--header-muted-gold);
    }
`;

export const SearchFormTextArea = styled(Field)`
    flex: 1;
    min-width: 0;
    padding: 8px 0;
    color: var(--header-text);
    font: inherit;
    background: transparent;
    border: 0;
    outline: none;

    &::placeholder {
        color: #ccbfc6;
    }
`;

export const SearchSubmit = styled.button`
    align-self: stretch;
    padding-inline: clamp(10px, 3vw, 22px);
    border: 0;
    border-radius: 7px;
    background: var(--header-accent);
    color: var(--gold-button-text);
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: background-color var(--header-motion);

    &:hover {
        background: var(--gold-button-hover);
    }

    &:focus-visible {
        outline-offset: -4px;
        outline-color: var(--gold-button-text);
    }
`;
