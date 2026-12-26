import { ACCOUNT_STATUS } from '../../constants/accountStatus.js'
import { ROUTES } from './routePaths.js'

export function getAccountRoute(accountStatus) {
  switch (accountStatus) {
    case ACCOUNT_STATUS.NEW:
      return ROUTES.WELCOME

    case ACCOUNT_STATUS.NO_PARTNER:
    case ACCOUNT_STATUS.RELATIONSHIP_ENDED:
    case ACCOUNT_STATUS.CONNECTED:
      return ROUTES.HOME

    default:
      return null
  }
}