const API = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const getEvents = () => request("/events");
export const getEvent = (id) => request(`/events/${id}`);
export const createEvent = (event) => request("/events", {
  method: "POST",
  body: JSON.stringify(event)
});
export const deleteEvent = (id) => request(`/events/${id}`, { method: "DELETE" });
export const getEventRegistrations = (eventId) => request(`/events/${eventId}/registrations`);
export const createRegistration = (registration) => request("/registrations", {
  method: "POST",
  body: JSON.stringify(registration)
});
export const deleteRegistration = (id) => request(`/registrations/${id}`, {
  method: "DELETE"
});
