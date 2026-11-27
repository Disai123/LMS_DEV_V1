import { stage01Labs } from './stage01'
import { stage02Labs } from './stage02'
import { stageSdlcLabs } from './stageSdlc'
import { stageDevDeployLabs } from './stageDevDeploy'
import { stageCapstoneLabs } from './stageCapstone'
import { MODULE_ASSIGNMENTS } from './moduleAssignments'
import { CAPSTONE_ECOMMERCE_ASSIGNMENTS } from './capstoneEcommerce'
import { CAPSTONE_TRIP_ASSIGNMENTS } from './capstoneTripPlanner'

export const EXERCISES = {
  ...stage01Labs,
  ...stage02Labs,
  ...stageSdlcLabs,
  ...stageDevDeployLabs,
  ...stageCapstoneLabs,
  ...MODULE_ASSIGNMENTS,
  ...CAPSTONE_ECOMMERCE_ASSIGNMENTS,
  ...CAPSTONE_TRIP_ASSIGNMENTS,
}
