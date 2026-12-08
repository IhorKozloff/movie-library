import styled from '@emotion/styled';

export const AuthBtn = styled.button`
    padding: 8px 11px;
    color: var(--header-text);
    font-size: 14px;
    line-height: 1.2;
    font-weight: 600;
    
    cursor: pointer;
    border: 1px solid transparent;
    border-radius: 8px;
    background: none;
    transition: color var(--header-motion), background-color var(--header-motion);

    &[name='register'] {
        border-color: var(--header-accent);
        color: var(--header-accent);
    }

    &:hover {
        color: var(--header-accent);
        background-color: rgba(229, 165, 106, 0.12);
    }
`;

export const EntriesAndLogOutWrapper = styled.div`
    display: flex;
    align-items: center;
    min-width: 0;
`;
export const AuthBtnList = styled.ul`
    display: flex;
    align-items: center;
    gap: 4px;
`;
export const UserEmail = styled.div`
    color: white;
    display: flex;
    align-items: center;
    min-width: 0;
    overflow-wrap: anywhere;
    font-size: 10px;

    @media screen and (min-width: 200px) {
        font-size: 14px;
    }
    @media screen and (min-width: 768px) {
        font-size: 16px;
    }
`;
export const EmailName = styled.p`
`;
export const EmailPrefix = styled.p`
    display: none;

    @media screen and (min-width: 620px) and (max-width: 767px) {
        display: block;
    }
    @media screen and (min-width: 1024px) {
        display: block;
    }
`; 

export const LogoutBtn = styled.button`
    width: 30px;
    height: 30px;
    cursor: pointer;
    border: none;
    flex: none;
    transition: transform var(--header-motion);
    background: none;
    padding-top: 2px;

    &:active {
        transform: scale(0.9);
    }
    & svg {
        fill: white;
    }
    @media screen and (min-width: 768px) {
        margin-left: 20px;
    }
`;
