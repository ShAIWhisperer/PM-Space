# Project Management Dashboard

## Project Structure
- `/src/components/` - React components
- `/src/data/` - JSON data files
- Main pages:
  - Dashboard (home)
  - Projects page
  - Team page

## Navigation
Using React Router for page navigation. Main routes:
- `/` - Dashboard
- `/projects` - Projects list
- `/team` - Team members

## Data Sources
- Team members data stored in `/src/data/company_employees.json`
- Project data stored in `/src/data/projects.json`
  - Contains comprehensive metrics, KPIs, and project tracking data
  - UI components need to be updated to display new metrics
  - Dashboard components need to be enhanced to visualize metrics

## Style Guidelines
- Using Material-UI (MUI) for components
- Consistent spacing using MUI's spacing system
- Responsive design using MUI's Grid system

## Development
- Development server runs on port 3000
- Start the app with `npm start`

## Data Handling
- Always use optional chaining (?.) when accessing nested metrics data
- Provide default values for metrics (0 for numbers, 'n/a' for text)
- Verify all data paths exist before rendering metrics
