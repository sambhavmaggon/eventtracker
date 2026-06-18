from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from dotenv import load_dotenv
from collections import Counter
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = MongoClient(os.getenv("MONGO_URI"))
db = client[os.getenv("DB_NAME", "eventtracker")]

events = db["events"]


@app.get("/")
def home():
    return {"message": "Analytics service running"}


@app.get("/analytics/events")
def analytics():

    data = list(events.find({}, {"_id": 0}))

    total_events = len(data)

    months = []
    locations = []

    for event in data:

        event_date = str(event.get("date", ""))

        if len(event_date) >= 7:
            months.append(event_date[:7])

        locations.append(event.get("location", "Unknown"))

    monthly = Counter(months)
    location_counts = Counter(locations)

    return {
        "totalEvents": total_events,
        "eventsByMonth": [
            {"month": month, "count": count}
            for month, count in sorted(monthly.items())
        ],
        "eventsByLocation": [
            {"location": location, "count": count}
            for location, count in location_counts.items()
        ]
    }