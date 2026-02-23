using Microsoft.AspNetCore.Mvc;
using PMDashboard.Services;

namespace PMDashboard.Controllers;

public class HomeController : Controller
{
    private readonly JsonDataService _data;

    public HomeController(JsonDataService data)
    {
        _data = data;
    }

    public IActionResult Index()
    {
        return View(_data.ProjectsData.Projects);
    }
}
