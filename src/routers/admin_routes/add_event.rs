use axum::{Json, extract::State, http::StatusCode, response::IntoResponse};
use serde::Deserialize;
use time::{OffsetDateTime, macros::format_description};

use crate::{
    limits::{EVENT_NAME_LIMT, LOCATION_LIMIT},
    state::AppState,
};

#[derive(Deserialize)]
pub struct EventCreation {
    name: String,
    // need to parse out into OffsetDateTime
    start_time: String,
    end_time: String,
    location: String,
}

pub async fn add_event(
    State(state): State<AppState>,
    Json(body): Json<EventCreation>,
) -> impl IntoResponse {
    if body.name.len() > EVENT_NAME_LIMT || body.location.len() > LOCATION_LIMIT {
        return Err(StatusCode::BAD_REQUEST);
    }

    // parse
    let time_format = format_description!(
        "[year]-[month]-[day]T[hour]:[minute] UTC[offset_hour sign:mandatory]:[offset_minute]"
    );

    let start_time = if let Ok(time) = OffsetDateTime::parse(&body.start_time, &time_format) {
        time
    } else {
        return Err(StatusCode::BAD_REQUEST);
    };

    let end_time = if let Ok(time) = OffsetDateTime::parse(&body.end_time, &time_format) {
        time
    } else {
        return Err(StatusCode::BAD_REQUEST);
    };

    if start_time > end_time {
        return Err(StatusCode::BAD_REQUEST);
    }

    // insert
    // TODO: Assign owner of events/modifier

    match sqlx::query!(
        "INSERT INTO events VALUES ($1, $2, $3, $4)",
        body.name,
        start_time,
        end_time,
        &body.location
    )
    .execute(&state.db_conn)
    .await
    {
        Ok(_) => Ok(()),
        Err(_) => Err(StatusCode::INTERNAL_SERVER_ERROR),
    }
}
