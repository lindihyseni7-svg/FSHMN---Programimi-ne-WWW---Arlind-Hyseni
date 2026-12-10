import React from "react";

export default function ActivityCard({ activity }) {
  return (
    <article className="card">
      <h2>{activity.title}</h2>

      <p className="muted">
        Kategoria: {activity.category}
      </p>

      <p>
        Çmimi: {activity.price === 0 ? "Falas" : `${activity.price} €`}
      </p>

      <p>
        {activity.places > 0
          ? `Vende të lira: ${activity.places}`
          : "Nuk ka vende të lira"}
      </p>
    </article>
  );
}