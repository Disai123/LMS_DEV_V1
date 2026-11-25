import { stage01Labs } from './stage01'
import { stage02Labs } from './stage02'
import { stageSdlcLabs } from './stageSdlc'
import { stageDevDeployLabs } from './stageDevDeploy'
import { stageCapstoneLabs } from './stageCapstone'
import { MODULE_ASSIGNMENTS } from './moduleAssignments'

export const EXERCISES = {
  ...stage01Labs,
  ...stage02Labs,
  ...stageSdlcLabs,
  ...stageDevDeployLabs,
  ...stageCapstoneLabs,
  ...MODULE_ASSIGNMENTS,
}
