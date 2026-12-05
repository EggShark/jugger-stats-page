use axum::http::StatusCode;
use axum::{Json, extract::State, response::IntoResponse};
use serde::Deserialize;
use sqlx::Error as SqlError;
use time::macros::format_description;
use time::{Date, Timestamp};

use crate::state::AppState;

#[derive(Deserialize)]
pub struct RegistrationReq {
    jersey_name: String,
    jersey_number: String,
    player_id: i32,
    team_id: i32,
    // will be assumed to be current date if not set
    date: Option<String>,
}

pub async fn register_player(
    State(state): State<AppState>,
    Json(body): Json<RegistrationReq>,
) -> impl IntoResponse {
    // for testing
    let date = if let Some(date_str) = body.date {
        let format = format_description!("[year]-[month]-[day]");
        match Date::parse(&date_str, &format) {
            Ok(v) => v,
            Err(_) => return Err(StatusCode::BAD_REQUEST),
        }
    } else {
        Timestamp::now().date()
    };

    // Make limit checks yk

    match sqlx::query!(
        "INSERT INTO leauge_registrations (jersey_name, jersey_number, player_id, team_id, date) VALUES ($1, $2, $3, $4, $5)",
        body.jersey_name,
        body.jersey_number,
        body.player_id,
        body.team_id,
        date
    ).execute(&state.db_conn)
    .await {
    	Ok(_) => Ok(()),
    	Err(SqlError::InvalidArgument(_)) => Err(StatusCode::BAD_REQUEST),
     	Err(SqlError::Database(v)) => {
      		if v.is_foreign_key_violation() {
            	Err(StatusCode::BAD_REQUEST)
         	} else {
             	Err(StatusCode::INTERNAL_SERVER_ERROR)
          	}
      	},
     	Err(_) => {
      		Err(StatusCode::INTERNAL_SERVER_ERROR)
      }
    }
}
