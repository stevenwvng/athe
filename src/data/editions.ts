export const editions = ["01"] as const;

export type EditionId = (typeof editions)[number];
