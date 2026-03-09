export { appRoleSchema } from './roles';
export type { AppRole } from './roles';

export {
    createHackathonSchema,
    updateHackathonSchema,
    listHackathonsSchema,
} from './hackathon';
export type {
    CreateHackathonInput,
    UpdateHackathonInput,
    ListHackathonsInput,
} from './hackathon';

export {
    createRegistrationSchema,
    updateRegistrationStatusSchema,
} from './registration';
export type {
    CreateRegistrationInput,
    UpdateRegistrationStatusInput,
} from './registration';

export {
    createTeamSchema,
    addTeamMemberSchema,
    removeTeamMemberSchema,
} from './team';
export type {
    CreateTeamInput,
    AddTeamMemberInput,
    RemoveTeamMemberInput,
} from './team';

export {
    createSubmissionSchema,
    updateSubmissionSchema,
} from './submission';
export type {
    CreateSubmissionInput,
    UpdateSubmissionInput,
} from './submission';

export {
    createRubricSchema,
    createRubricCriterionSchema,
    createJudgeScoreSchema,
} from './judging';
export type {
    CreateRubricInput,
    CreateRubricCriterionInput,
    CreateJudgeScoreInput,
} from './judging';
