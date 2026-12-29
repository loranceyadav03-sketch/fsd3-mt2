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

export const getItems = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`/items${query ? `?${query}` : ""}`);
};
export const getItem = (id) => request(`/items/${id}`);
export const createItem = (item) => request("/items", { method: "POST", body: JSON.stringify(item) });
export const updateItem = (id, changes) => request(`/items/${id}`, { method: "PUT", body: JSON.stringify(changes) });
export const deleteItem = (id) => request(`/items/${id}`, { method: "DELETE" });
