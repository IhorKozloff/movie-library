import styled from '@emotion/styled';
import { ThemeType } from 'Interfaces/theme-interfaces';

interface IProps {
    themeStyle: ThemeType;
}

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
    min-width: 0;
    overflow-wrap: anywhere;
    border:${(props: IProps) => props.themeStyle === 'light' ? 'none' : '1px solid #95949A'};
`;
