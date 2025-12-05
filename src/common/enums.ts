export enum ListTitles {
  Projects = "Projects",
  Departments = "Departments",
  ReferencedApplication = "ReferencedApplications",
  Secretariat = "Secretariat",
  Reviewers = "Reviewers",
  WeeklyLog = "WeeklyLog",
  CodeCounters = "DepartmentCodeCounters",
}

export enum ProjectSteps {
  DocumentPreparation = 1,
  SubmittedForApproval = 2,
  ApprovedByOperations = 3,
  InReview = 4,
  ApprovedByReviewers = 5,
  SentToCustomer = 6,
  OnGoing = 7,
  Closed = 8,
  Archived = 9,
  Deleted = 10,
}

export enum WFStates {
  SubmittedForApproval = 10,
  FlowSubmittedForApproval = 20,
  ApprovedByOperations = 25,
  FlowApprovedByOperations = 26,
  SentToReviewer = 50,
  ApprovedByReviewers = 105,
  OnGoing = 120,
  Above80Budget = 121,
  Above90Budget = 122,
  SentSignSignOff = 140,
  FlowSentSignOff = 141,
  Extension = 145,
  SentExtension = 146,
  OverBudget = 150,
  BackInBudget = 160,
}

export const ProjectFilters = {
  Admin: `ProjectStepId le ${ProjectSteps.Closed}`,
  MyProjects: `ProjectStepId lt ${ProjectSteps.Closed} and ProjectCreatorId eq {userId}`,
  ManagedProjects: `ProjectStepId lt ${ProjectSteps.Closed} and ProjectManagerId eq {userId}`,
  ReviewingProjects: `ProjectStepId eq ${ProjectSteps.SubmittedForApproval}`,
};

export const FollowUpFilters = {
  Archived: `ProjectStepId eq ${ProjectSteps.Archived}`,
  Pipeline: `ProjectStepId gt ${ProjectSteps.ApprovedByOperations} and ProjectStepId le ${ProjectSteps.SentToCustomer}`,
  InProgress: `ProjectStepId gt ${ProjectSteps.SentToCustomer} and ProjectStepId lt ${ProjectSteps.Closed}`,
  Closed: `ProjectStepId eq ${ProjectSteps.Closed}`,
};

export enum ProjectTypes {
  SmallProject = "Small Project",
  StructuralProject = "Structural Project",
  CentralProject = "Central Project",
  ClientProject = "Client Project",
}
