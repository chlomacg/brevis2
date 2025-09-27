// e.g.  main.brevis:202:14
export type Index = {
    row: number,
    column: number,
    file: FileRef,
};
export type Area = [Index, Index];

export type FileRef = {
    path: string,
    name: string,
}
export type FilesNotFoundError = FileRef[]

export type Code = {
    text: string,
    newlines: { index: Index }[],
    fileBoundaries: { end: Index }[]
}

export function read(sourcePaths: string[]): Code | FilesNotFoundError {
    return [];
}