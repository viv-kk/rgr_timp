import { useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

const defaultEventForm = {
  title: "",
  venue_name: "Сибирь Арена",
  starts_at: ""
};

export default function AdminEventsPage() {
  const { me, events, loadEvents } = useAuth();
  const [eventForm, setEventForm] = useState(defaultEventForm);

  async function createEvent(event) {
    event.preventDefault();
    try {
      await api.post("/events", {
        ...eventForm,
        starts_at: new Date(eventForm.starts_at).toISOString()
      });
      setEventForm(defaultEventForm);
      loadEvents();
    } catch {
      alert("Не удалось создать мероприятие");
    }
  }

  if (me?.role !== "admin") {
    return (
      <section className="card">
        <h2>Доступ ограничен</h2>
        <p>Страница доступна только администратору.</p>
      </section>
    );
  }

  return (
    <>
      <section className="card page-head">
        <h2>Панель администратора</h2>
        <p className="muted">Создавай мероприятия и управляй расписанием площадки.</p>
      </section>

      <form className="card" onSubmit={createEvent}>
        <h3>Создать мероприятие</h3>
        <label>
          Название
          <input
            value={eventForm.title}
            onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
            required
          />
        </label>
        <label>
          Площадка
          <input
            value={eventForm.venue_name}
            onChange={(e) => setEventForm({ ...eventForm, venue_name: e.target.value })}
            required
          />
        </label>
        <label>
          Дата и время
          <input
            type="datetime-local"
            value={eventForm.starts_at}
            onChange={(e) => setEventForm({ ...eventForm, starts_at: e.target.value })}
            required
          />
        </label>
        <button type="submit">Создать</button>
      </form>

      <section className="card">
        <h3>Список мероприятий</h3>
        {events.length === 0 ? (
          <p>Пока нет созданных мероприятий.</p>
        ) : (
          <ul className="list">
            {events.map((event) => (
              <li key={event.id}>
                {event.title} — {event.venue_name} ({new Date(event.starts_at).toLocaleString()})
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
