using System.Text.Json;
using PMDashboard.Models;

namespace PMDashboard.Services;

public class JsonDataService
{
    public ProjectsData ProjectsData { get; private set; } = new();
    public EmployeesData EmployeesData { get; private set; } = new();

    public JsonDataService(IWebHostEnvironment env)
    {
        var options = new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        };

        var projectsPath = Path.Combine(env.WebRootPath, "data", "projects.json");
        if (File.Exists(projectsPath))
        {
            var json = File.ReadAllText(projectsPath);
            ProjectsData = JsonSerializer.Deserialize<ProjectsData>(json, options) ?? new ProjectsData();
        }

        var employeesPath = Path.Combine(env.WebRootPath, "data", "company_employees.json");
        if (File.Exists(employeesPath))
        {
            var json = File.ReadAllText(employeesPath);
            EmployeesData = JsonSerializer.Deserialize<EmployeesData>(json, options) ?? new EmployeesData();
        }
    }
}
