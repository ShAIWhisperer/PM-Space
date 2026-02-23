using Microsoft.AspNetCore.Mvc;
using PMDashboard.Services;

namespace PMDashboard.Controllers;

public class ProjectsController : Controller
{
    private readonly JsonDataService _data;

    public ProjectsController(JsonDataService data)
    {
        _data = data;
    }

    public IActionResult Index()
    {
        return View(_data.ProjectsData.Projects);
    }

    public IActionResult Details(int id)
    {
        var project = _data.ProjectsData.Projects.FirstOrDefault(p => p.Id == id);
        if (project == null)
            return NotFound();

        return View(project);
    }
}
