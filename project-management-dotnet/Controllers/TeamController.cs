using Microsoft.AspNetCore.Mvc;
using PMDashboard.Services;

namespace PMDashboard.Controllers;

public class TeamController : Controller
{
    private readonly JsonDataService _data;

    public TeamController(JsonDataService data)
    {
        _data = data;
    }

    public IActionResult Index()
    {
        return View(_data.EmployeesData.Employees);
    }
}
