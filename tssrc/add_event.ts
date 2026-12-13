import { addFormError } from "./data_form_error.js"
import { timezoneOffsets } from "./time_zone_selector.js";

interface AddEventBody {
		name: String,
    start_time: String,
    end_time: String,
    location: String,
}

async function addEvent() {
	const eventNameInput = document.getElementById("event-form-name") as HTMLInputElement;
	const eventLocationIput = document.getElementById("event-form-location") as HTMLInputElement;

	const eventStartInput = document.getElementById("event-form-start-time") as HTMLInputElement;

	const eventEndInput = document.getElementById("event-form-end-time") as HTMLInputElement;

	const eventTZInput = document.getElementById("event-form-tz") as HTMLInputElement;
	// check if empty
	console.log(eventStartInput.value);
	const name = eventNameInput.value;
	const location = eventLocationIput.value;

	if (name.length == 0 || name.length > 40) {
		addFormError(eventNameInput, "event name cannot be empty and must be less than 40 characters");
		return;
	}

	// or with limit
	if (location.length == 0 || location.length > 40) {
		addFormError(eventLocationIput, "event location cannot be empty and must be less than 40 characters");
		return;
	}

	let start_time = new Date(eventStartInput.value);
	// how you check for validity IG ty javascipt
	if (isNaN(start_time.getTime())) {
		addFormError(eventStartInput, "event start time must be selected");
		return;
	}

	const end_time = new Date(eventEndInput.value);
	if (isNaN(end_time.getTime())) {
		addFormError(eventEndInput, "event end time must be selected");
		return;
	}

	let time_zone = eventTZInput.value;
	if (timezoneOffsets[time_zone] == undefined) {
		addFormError(eventTZInput, "event time zone must be a valid timze zone from drop down");
		return;
	}
	time_zone = timezoneOffsets[time_zone]!;
	// construct strings
	const eventStartStr = `${start_time.getFullYear()}-${start_time.getMonth()}-${start_time.getDay()}T${start_time.getHours()}:${start_time.getMinutes()} UTC${time_zone}`;
	const eventEndStr = `${end_time.getFullYear()}-${end_time.getMonth()}-${end_time.getDay()}T${end_time.getHours()}:${end_time.getMinutes()} UTC${time_zone}`;

	const body: AddEventBody = {
		name: name,
		location: location,
		start_time: eventStartStr,
		end_time: eventEndStr,
	};

	const res = await fetch("/admin/add_event", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify(body)
	});

	if (res.status != 200) {
		console.log("FREAK OUT SELL EVERTRHING");
	}

}



function addFormEvent(e: Event) {
	if (e.preventDefault) {
		e.preventDefault();
	}

	addEvent();

	return false;
}


const eventForm = document.getElementById("event-form") as HTMLFormElement;
eventForm.addEventListener("submit", addFormEvent);