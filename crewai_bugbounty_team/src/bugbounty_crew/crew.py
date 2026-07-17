from crewai import Agent, Crew, Process, Task
from crewai.project import CrewBase, agent, crew, task

from bugbounty_crew.tools.exposure_tool import ExposureCheckTool
from bugbounty_crew.tools.recon_tool import HttpReconTool
from bugbounty_crew.tools.report_tool import SaveReportTool
from bugbounty_crew.tools.review_tool import ListFindingsTool, LogEfficiencyNoteTool
from bugbounty_crew.tools.scope_tool import ScopeCheckTool
from bugbounty_crew.tools.storage_tool import StoreFindingTool


@CrewBase
class BugBountyCrew:
    """Recon -> triage -> documentation -> storage crew for bug bounty work."""

    agents_config = "../../config/agents.yaml"
    tasks_config = "../../config/tasks.yaml"

    @agent
    def recon_specialist(self) -> Agent:
        return Agent(
            config=self.agents_config["recon_specialist"],
            tools=[ScopeCheckTool(), HttpReconTool(), ExposureCheckTool()],
            verbose=True,
        )

    @agent
    def vulnerability_analyst(self) -> Agent:
        return Agent(
            config=self.agents_config["vulnerability_analyst"],
            verbose=True,
        )

    @agent
    def report_writer(self) -> Agent:
        return Agent(
            config=self.agents_config["report_writer"],
            verbose=True,
        )

    @agent
    def quality_reviewer(self) -> Agent:
        return Agent(
            config=self.agents_config["quality_reviewer"],
            tools=[ListFindingsTool(), LogEfficiencyNoteTool()],
            verbose=True,
        )

    @agent
    def archivist(self) -> Agent:
        return Agent(
            config=self.agents_config["archivist"],
            tools=[SaveReportTool(), StoreFindingTool()],
            verbose=True,
        )

    @task
    def recon_task(self) -> Task:
        return Task(config=self.tasks_config["recon_task"])

    @task
    def triage_task(self) -> Task:
        return Task(config=self.tasks_config["triage_task"])

    @task
    def documentation_task(self) -> Task:
        return Task(config=self.tasks_config["documentation_task"])

    @task
    def review_task(self) -> Task:
        return Task(config=self.tasks_config["review_task"])

    @task
    def storage_task(self) -> Task:
        return Task(config=self.tasks_config["storage_task"])

    @crew
    def crew(self) -> Crew:
        return Crew(
            agents=self.agents,
            tasks=self.tasks,
            process=Process.sequential,
            verbose=True,
        )
