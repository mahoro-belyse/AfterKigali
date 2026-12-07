// Maps internal activity ids to human labels. Used by search and by the frontend.
export const ACTIVITY_LABELS = {
  coding: 'Coding',
  sports: 'Sports',
  art: 'Art',
  music: 'Music',
  tutoring: 'Tutoring',
  dance: 'Dance',
  'robotics-science': 'Robotics and science',
  'drama-debate': 'Drama and debate',
};

export const ACTIVITY_IDS = Object.keys(ACTIVITY_LABELS);
export const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
export const AGE_GROUPS = ['6-9','10-13','14-18'];