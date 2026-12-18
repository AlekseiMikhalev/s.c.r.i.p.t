import { activityHandlers } from './activity';
import { catalogHandlers } from './catalog';
import { sessionHandlers } from './session';

/** Every mocked endpoint, one module per backend domain. */
export const handlers = [...sessionHandlers, ...catalogHandlers, ...activityHandlers];
