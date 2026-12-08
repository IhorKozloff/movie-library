declare module '*.png';
declare module '*.jpg';
declare module '*.svg' {
    const url: string;
    export default url;
}
