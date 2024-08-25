import Route from '@ember/routing/route';
import type { Resolved } from './resolved';

export type ModelFrom<R extends Route> = Resolved<ReturnType<R['model']>>;
