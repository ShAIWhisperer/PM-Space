using System.Text.Json.Serialization;

namespace PMDashboard.Models;

public class ProjectsData
{
    [JsonPropertyName("projects")]
    public List<Project> Projects { get; set; } = new();
}

public class Project
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("description")]
    public string Description { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";

    [JsonPropertyName("progress")]
    public int Progress { get; set; }

    [JsonPropertyName("team")]
    public string Team { get; set; } = "";

    [JsonPropertyName("deadline")]
    public string Deadline { get; set; } = "";

    [JsonPropertyName("priority")]
    public string Priority { get; set; } = "";

    [JsonPropertyName("startDate")]
    public string StartDate { get; set; } = "";

    [JsonPropertyName("budget")]
    public string Budget { get; set; } = "";

    [JsonPropertyName("tags")]
    public List<string>? Tags { get; set; }

    [JsonPropertyName("metrics")]
    public ProjectMetrics? Metrics { get; set; }

    [JsonPropertyName("assignedTo")]
    public List<TeamMember> AssignedTo { get; set; } = new();

    [JsonPropertyName("tasks")]
    public List<ProjectTask> Tasks { get; set; } = new();

    [JsonPropertyName("epics")]
    public List<Epic> Epics { get; set; } = new();

    [JsonPropertyName("sprints")]
    public List<Sprint> Sprints { get; set; } = new();

    [JsonPropertyName("milestones")]
    public List<Milestone> Milestones { get; set; } = new();

    [JsonPropertyName("risks")]
    public List<Risk> Risks { get; set; } = new();

    [JsonPropertyName("impediments")]
    public List<Impediment> Impediments { get; set; } = new();

    [JsonPropertyName("updates")]
    public List<ProjectUpdate> Updates { get; set; } = new();
}

public class TeamMember
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("role")]
    public string Role { get; set; } = "";
}

public class ProjectMetrics
{
    [JsonPropertyName("costPerformanceIndex")]
    public double CostPerformanceIndex { get; set; }

    [JsonPropertyName("schedulePerformanceIndex")]
    public double SchedulePerformanceIndex { get; set; }

    [JsonPropertyName("estimatedCompletion")]
    public string EstimatedCompletion { get; set; } = "";

    [JsonPropertyName("budgetUtilization")]
    public double BudgetUtilization { get; set; }

    [JsonPropertyName("earnedValue")]
    public EarnedValueMetrics? EarnedValue { get; set; }

    [JsonPropertyName("teamVelocity")]
    public TeamVelocity? TeamVelocity { get; set; }

    [JsonPropertyName("qualityMetrics")]
    public QualityMetrics? QualityMetrics { get; set; }

    [JsonPropertyName("teamMetrics")]
    public TeamMetrics? TeamMetrics { get; set; }

    [JsonPropertyName("securityMetrics")]
    public SecurityMetrics? SecurityMetrics { get; set; }

    [JsonPropertyName("businessMetrics")]
    public BusinessMetrics? BusinessMetrics { get; set; }
}

public class EarnedValueMetrics
{
    [JsonPropertyName("plannedValue")]
    public double PlannedValue { get; set; }

    [JsonPropertyName("earnedValue")]
    public double EarnedValue { get; set; }

    [JsonPropertyName("actualCost")]
    public double ActualCost { get; set; }

    [JsonPropertyName("estimateToComplete")]
    public double EstimateToComplete { get; set; }

    [JsonPropertyName("variance")]
    public double Variance { get; set; }
}

public class TeamVelocity
{
    [JsonPropertyName("current")]
    public int Current { get; set; }

    [JsonPropertyName("average")]
    public double Average { get; set; }

    [JsonPropertyName("trend")]
    public string Trend { get; set; } = "";

    [JsonPropertyName("predictability")]
    public int Predictability { get; set; }
}

public class QualityMetrics
{
    [JsonPropertyName("codeQuality")]
    public int CodeQuality { get; set; }

    [JsonPropertyName("testCoverage")]
    public int TestCoverage { get; set; }

    [JsonPropertyName("bugDensity")]
    public double BugDensity { get; set; }

    [JsonPropertyName("securityScore")]
    public int SecurityScore { get; set; }

    [JsonPropertyName("technicalDebt")]
    public TechnicalDebt? TechnicalDebt { get; set; }
}

public class TechnicalDebt
{
    [JsonPropertyName("score")]
    public int Score { get; set; }

    [JsonPropertyName("criticalIssues")]
    public int CriticalIssues { get; set; }

    [JsonPropertyName("plannedRefactoring")]
    public int PlannedRefactoring { get; set; }
}

public class TeamMetrics
{
    [JsonPropertyName("capacityUtilization")]
    public int CapacityUtilization { get; set; }

    [JsonPropertyName("sprintBurndown")]
    public int SprintBurndown { get; set; }

    [JsonPropertyName("taskCompletionRate")]
    public int TaskCompletionRate { get; set; }

    [JsonPropertyName("teamHealth")]
    public TeamHealth? TeamHealth { get; set; }

    [JsonPropertyName("collaboration")]
    public Collaboration? Collaboration { get; set; }
}

public class TeamHealth
{
    [JsonPropertyName("satisfaction")]
    public int Satisfaction { get; set; }

    [JsonPropertyName("engagement")]
    public int Engagement { get; set; }

    [JsonPropertyName("overallMorale")]
    public int OverallMorale { get; set; }
}

public class Collaboration
{
    [JsonPropertyName("crossTeamDependencies")]
    public int CrossTeamDependencies { get; set; }

    [JsonPropertyName("reviewTurnaroundTime")]
    public string ReviewTurnaroundTime { get; set; } = "";

    [JsonPropertyName("pairProgrammingHours")]
    public int PairProgrammingHours { get; set; }
}

public class SecurityMetrics
{
    [JsonPropertyName("vulnerabilitiesFound")]
    public int VulnerabilitiesFound { get; set; }

    [JsonPropertyName("vulnerabilitiesFixed")]
    public int VulnerabilitiesFixed { get; set; }

    [JsonPropertyName("averageTimeToFix")]
    public string AverageTimeToFix { get; set; } = "";

    [JsonPropertyName("securityTestCoverage")]
    public int SecurityTestCoverage { get; set; }

    [JsonPropertyName("complianceScore")]
    public int ComplianceScore { get; set; }

    [JsonPropertyName("securityIncidents")]
    public int SecurityIncidents { get; set; }

    [JsonPropertyName("penetrationTestResults")]
    public string PenetrationTestResults { get; set; } = "";

    [JsonPropertyName("gdprCompliance")]
    public int GdprCompliance { get; set; }
}

public class BusinessMetrics
{
    [JsonPropertyName("stakeholderSatisfaction")]
    public int StakeholderSatisfaction { get; set; }

    [JsonPropertyName("businessValueDelivered")]
    public string BusinessValueDelivered { get; set; } = "";

    [JsonPropertyName("strategicAlignment")]
    public int StrategicAlignment { get; set; }

    [JsonPropertyName("riskProfile")]
    public string RiskProfile { get; set; } = "";
}

public class ProjectTask
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";

    [JsonPropertyName("assignee")]
    public string Assignee { get; set; } = "";

    [JsonPropertyName("dueDate")]
    public string DueDate { get; set; } = "";

    [JsonPropertyName("priority")]
    public string Priority { get; set; } = "";

    [JsonPropertyName("estimatedHours")]
    public int EstimatedHours { get; set; }

    [JsonPropertyName("actualHours")]
    public int ActualHours { get; set; }
}

public class Epic
{
    [JsonPropertyName("id")]
    public string Id { get; set; } = "";

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";

    [JsonPropertyName("description")]
    public string Description { get; set; } = "";

    [JsonPropertyName("assignee")]
    public string Assignee { get; set; } = "";

    [JsonPropertyName("priority")]
    public string Priority { get; set; } = "";

    [JsonPropertyName("progress")]
    public int Progress { get; set; }

    [JsonPropertyName("userStories")]
    public List<UserStory> UserStories { get; set; } = new();
}

public class UserStory
{
    [JsonPropertyName("id")]
    public string Id { get; set; } = "";

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";

    [JsonPropertyName("description")]
    public string Description { get; set; } = "";

    [JsonPropertyName("assignee")]
    public string Assignee { get; set; } = "";

    [JsonPropertyName("storyPoints")]
    public int StoryPoints { get; set; }

    [JsonPropertyName("tasks")]
    public List<EpicTask> Tasks { get; set; } = new();
}

public class EpicTask
{
    [JsonPropertyName("id")]
    public string Id { get; set; } = "";

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";

    [JsonPropertyName("assignee")]
    public string Assignee { get; set; } = "";

    [JsonPropertyName("type")]
    public string Type { get; set; } = "";

    [JsonPropertyName("priority")]
    public string Priority { get; set; } = "";

    [JsonPropertyName("timeSpent")]
    public string TimeSpent { get; set; } = "";
}

public class Sprint
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";

    [JsonPropertyName("startDate")]
    public string StartDate { get; set; } = "";

    [JsonPropertyName("endDate")]
    public string EndDate { get; set; } = "";

    [JsonPropertyName("goal")]
    public string Goal { get; set; } = "";

    [JsonPropertyName("storyPoints")]
    public StoryPoints? StoryPoints { get; set; }

    [JsonPropertyName("velocity")]
    public int? Velocity { get; set; }

    [JsonPropertyName("completionRate")]
    public int? CompletionRate { get; set; }

    [JsonPropertyName("retrospective")]
    public Retrospective? Retrospective { get; set; }

    [JsonPropertyName("metrics")]
    public SprintMetrics? Metrics { get; set; }
}

public class StoryPoints
{
    [JsonPropertyName("committed")]
    public int Committed { get; set; }

    [JsonPropertyName("completed")]
    public int Completed { get; set; }
}

public class Retrospective
{
    [JsonPropertyName("whatWentWell")]
    public List<string> WhatWentWell { get; set; } = new();

    [JsonPropertyName("whatCouldBeImproved")]
    public List<string> WhatCouldBeImproved { get; set; } = new();

    [JsonPropertyName("actionItems")]
    public List<string> ActionItems { get; set; } = new();
}

public class SprintMetrics
{
    [JsonPropertyName("plannedTasks")]
    public int PlannedTasks { get; set; }

    [JsonPropertyName("completedTasks")]
    public int CompletedTasks { get; set; }

    [JsonPropertyName("bugs")]
    public int Bugs { get; set; }

    [JsonPropertyName("teamCapacity")]
    public int TeamCapacity { get; set; }

    [JsonPropertyName("actualHours")]
    public int ActualHours { get; set; }
}

public class Milestone
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("completed")]
    public bool Completed { get; set; }

    [JsonPropertyName("date")]
    public string Date { get; set; } = "";
}

public class Risk
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("description")]
    public string Description { get; set; } = "";

    [JsonPropertyName("severity")]
    public string Severity { get; set; } = "";

    [JsonPropertyName("mitigation")]
    public string Mitigation { get; set; } = "";
}

public class Impediment
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("description")]
    public string Description { get; set; } = "";

    [JsonPropertyName("reportedDate")]
    public string ReportedDate { get; set; } = "";
}

public class ProjectUpdate
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("content")]
    public string Content { get; set; } = "";

    [JsonPropertyName("author")]
    public string Author { get; set; } = "";

    [JsonPropertyName("date")]
    public string Date { get; set; } = "";
}
