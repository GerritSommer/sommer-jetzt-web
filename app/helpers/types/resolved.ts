export type Resolved<P> = P extends Promise<infer T> ? T : P;
