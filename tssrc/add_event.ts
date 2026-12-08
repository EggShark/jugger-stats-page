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
	const eventStartTZ = document.getElementById("event-form-start-tz") as HTMLInputElement;

	const eventEndInput = document.getElementById("event-form-end-time") as HTMLInputElement;
	const eventEndTZ = document.getElementById("event-form-end-tz") as HTMLInputElement;

	// check if empty
	console.log(eventStartInput.value);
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