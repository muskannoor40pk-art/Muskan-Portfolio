"""Run: python build_projects.py  ->  creates projects-data.js"""
import json

BASE = "https://muskannoor40pk-art.github.io/"

# (title, tag, folder, icon, description)
projects = [
    ("M.K Software Company", "Business Website", "my-first-website/", "🏢", "Responsive website for a software company."),
    ("French Calculator", "JavaScript App", "french-interactive-calculator-20261031-1800/", "🧮", "Interactive calculator with a French interface."),
    ("French Expense Tracker", "Web App", "french-expense-tracker-20261028-0409/", "💶", "Track your daily expenses in French."),
    ("Chinese Currency Converter", "JavaScript App", "chinese-currency-converter-20261102-0900/", "💱", "Currency converter web app."),
    ("Cafe Menu", "Business Website", "Cafe-Menu-/", "☕", "Clean, responsive menu page for a cafe."),
    ("Turkish Pomodoro Focus Timer", "Web App", "turkish-pomodoro-focus-timer-20261101-1800/", "⏱️", "Pomodoro timer to stay focused."),
    ("German Portfolio Landing Page", "Landing Page", "german-portfolio-landing-page-20261031-0900/", "🌐", "Personal portfolio landing page."),
    ("German Habit Tracker", "Web App", "german-habit-tracker-20261024-0900/", "✅", "Build daily habits and track your streaks."),
]

data = [
    {"title": t, "tag": tag, "url": BASE + folder, "icon": icon, "desc": desc}
    for t, tag, folder, icon, desc in projects
]

with open("projects-data.js", "w", encoding="utf-8") as f:
    f.write("window.PROJECTS = " + json.dumps(data, indent=2) + ";\n")

print(f"Done! {len(data)} projects written to projects-data.js")