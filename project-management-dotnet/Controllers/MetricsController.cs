using Microsoft.AspNetCore.Mvc;
using PMDashboard.Services;

namespace PMDashboard.Controllers;

public class MetricsController : Controller
{
    private readonly JsonDataService _data;

    public MetricsController(JsonDataService data)
    {
        _data = data;
    }

    public IActionResult Index()
    {
        return View(_data.ProjectsData.Projects);
    }
}
