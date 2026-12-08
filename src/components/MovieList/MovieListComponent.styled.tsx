import styled from '@emotion/styled';

export const MovieGrid = styled.ul`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;

    @media (min-width: 520px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (min-width: 768px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
`;

export const MovieListItem = styled.li`
    display: flex;
    min-width: 0;
`;
