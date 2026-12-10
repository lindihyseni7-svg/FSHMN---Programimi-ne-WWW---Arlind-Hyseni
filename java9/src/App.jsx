import { useState } from "react";
import { activities } from "./data.js";
import ActivityCard from "./ActivityCard.jsx";
import FilterBar from "./FilterBar.jsx";

export default function App() {
  const [search, setSearch] = useState("");

  // Filtro aktivitetet sipas tekstit të kërkuar
  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div>
      <header>
        <h1>Katalogu i aktiviteteve</h1>
        <p>Zgjedh aktivitetin që të intereson!</p>
      </header>

      <main>
        <FilterBar
          search={search}
          onSearchChange={setSearch}
        />

        <p className="results-count">
          Numri i rezultateve: {filteredActivities.length}
        </p>

        {filteredActivities.length > 0 ? (
          <section className="grid">
            {filteredActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
              />
            ))}
          </section>
        ) : (
          <p className="empty-state">
            Nuk u gjet asnjë aktivitet.
          </p>
        )}
      </main>
    </div>
  );
}