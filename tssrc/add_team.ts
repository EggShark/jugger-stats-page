import { addFormError } from "./data_form_error.js";

async function addTeam() {
	const TEAM_NAME_LIMIT = 40 as const;
	const TEAM_LOCATION_LIMIT = 40 as const;

	const data = new FormData(team_form);

	console.log("Hello :3");

	const name_input = document.getElementById("team-form-name")!;
	const location_input = document.getElementById("team-form-location")!;
	const captain_input = document.getElementById("team-form-captain-id")!;

	const team_name = data.get("team-form-name") as string;
	const team_location = data.get("team-form-location") as string;
	const captain_id = data.get("team-form-captain-id") as string;

	if (team_name.length > TEAM_NAME_LIMIT) {
		addFormError(name_input, "Team name must be less than 40 characters");
		return;
	}

	if (team_name.length == 0) {
		addFormError(name_input, "Team name cannot be empty");
		return;
	}

	if (team_location.length > TEAM_LOCATION_LIMIT) {
		addFormError(location_input, "Team location must be less than 40 characters");
		return;
	}

	if (team_location.length == 0) {
		addFormError(location_input, "team location cannot be empty");
		return;
	}

	if (!/^[0-9]+$/.test(captain_id)) {
		addFormError(captain_input, "captain id must be an integer");
		return;
	}


	const res =  await fetch("/admin/add_team", {
		method: "POST",
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			name: team_name,
			location: team_location,
			captain_id: +captain_id,
		})
	});

	if (res.status != 200) {
		console.log("ERM ERROR!");
		return;
	}

	const body = await res.json();
	console.log("body");
}


function addTeamEvent(e: Event) {
	if (e.preventDefault) {
		e.preventDefault();
	}

	addTeam();

	return false;
}

const team_form = document.getElementById("add-team-form") as HTMLFormElement;
team_form.addEventListener("submit", addTeamEvent);