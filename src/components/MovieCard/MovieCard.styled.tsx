import styled from '@emotion/styled';
import { ThemeType } from 'Interfaces/theme-interfaces';

interface IProps {
    themeStyle: ThemeType
}

export const CardDescription = styled.div`
    --card-accent-text: ${(props: IProps) => props.themeStyle === 'light' ? '#903800' : '#482000'};
    background-color: ${(props: IProps) => props.themeStyle === 'light' ? 'transparent' : '#95949A'};
`;   

export const MovieReleaseDelimeter = styled.span`
    background-color: ${(props: IProps) => props.themeStyle === 'light' ? '#FF6B01' : '#C55206'};
`;
export const MovieRelease = styled.span`
    color: var(--card-accent-text);
`;
export const MovieRating = styled.span`
    color: #211b24;
`;
export const MovieGenres = styled.span`
    color: var(--card-accent-text);
`;
