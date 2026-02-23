using System.Text.Json.Serialization;

namespace PMDashboard.Models;

public class EmployeesData
{
    [JsonPropertyName("employees")]
    public List<Employee> Employees { get; set; } = new();
}

public class Employee
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("role")]
    public string Role { get; set; } = "";

    [JsonPropertyName("team")]
    public string Team { get; set; } = "";

    [JsonPropertyName("email")]
    public string Email { get; set; } = "";

    [JsonPropertyName("joinDate")]
    public string JoinDate { get; set; } = "";
}
