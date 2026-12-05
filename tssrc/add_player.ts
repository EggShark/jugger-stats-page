import { addFormError } from "./data_form_error.js";

interface AddPlayerReq {
	player_name: string,
	player_team_info?: PlayerTeamInfo,
}

interface PlayerTeamInfo {
	player_team_id: number,
	player_jersey_num: string,
	player_jersey_name: string,
}

async function addPlayer() {
	const formData = new FormData(player_form);

	const addToTeam = document.getElementById("add-to-team-check") as HTMLInputElement;
	const name = formData.get("form-player-name") as string;
	const addingToTeam = formData.get("form-add-to-team") as string;

	if (name.length == 0) {
		addFormError(document.getElementById("form-player-name")!, "player name cannot be empty")
		return;
	}

	const reqBody: AddPlayerReq = {
		player_name: name,
	};
	// do more stuff
	if (addToTeam.checked) {
		const teamId = formData.get("form-team-name") as string;
		const jerseyNum = formData.get("form-jersey-number") as string;
		const jerseyName = formData.get("form-jersey-name") as string;

		if (!/^[0-9]+$/.test(jerseyNum) || jerseyNum.length > 4 || jerseyNum.length == 0) {
			console.log("DIE");
			addFormError(document.getElementById("form-jersey-number")!, "jersey number must but an 4 digit integer");
			return;
		}

		if (!/^[0-9]+$/.test(teamId)) {
			addFormError(document.getElementById("form-team-name")!, "team id must be a number");
			return;
		}

		if (jerseyName.length == 0) {
			addFormError(document.getElementById("form-jersey-name")!, "jersey name cannot be empty");
			return;
		}

		if (teamId.length == 0) {
			addFormError(document.getElementById("form-team-name")!, "team name cannot be empty");
			return;
		}

		const teamInfo: PlayerTeamInfo = {
			player_team_id: +teamId,
			player_jersey_num: jerseyNum,
			player_jersey_name: jerseyName
		};
	}

	const res = await fetch("/admin/add_player", {
		method: "POST",
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(reqBody),
	});

	if (res.status != 200) {
		console.log("FREAK THE OUT");
	}
}

function addPlayerEvent(e: Event) {
	if (e.preventDefault) {
		e.preventDefault();
	}

	addPlayer();

	return false;
}

const player_form = document.getElementById("add-player-form") as HTMLFormElement;
player_form.addEventListener("submit", addPlayerEvent);