import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api";
const EMPTY = { company: "", role: "", status: "Applied", applied_date: "", interview_date: "" };
const STATUS = ["Applied", "Interview", "Offer", "Rejected"];

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState({ username: "", password: "" });
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [msg, setMsg] = useState("");

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setJobs([]);
  }

  async function api(path, method = "GET", body) {
    const headers = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(API + path, { method, headers, body: body && JSON.stringify(body) });
    const data = res.status === 204 ? null : await res.json();
    if (!res.ok) {
      const expired = res.status === 401 && token;
      if (expired) logout();
      setMsg(
        expired
          ? "Session expired. Please log in again."
          : data.detail || Object.values(data).flat().join(" ")
      );
      throw new Error("API error");
    }
    setMsg("");
    return data;
  }
  const load = () =>
    api(`/jobs/?search=${encodeURIComponent(search)}&status=${filter}`).then(setJobs);

  useEffect(() => { if (token) load(); }, [token, search, filter]);

  async function login() {
    const data = await api("/login/", "POST", user);
    localStorage.setItem("token", data.access);
    setToken(data.access);
  }

  async function register() {
    await api("/register/", "POST", user);
    setMsg("Account ban gaya, ab login karo");
  }

  async function save(e) {
    e.preventDefault();
    const body = { ...form, interview_date: form.interview_date || null };
    await api(form.id ? `/jobs/${form.id}/` : "/jobs/", form.id ? "PUT" : "POST", body);
    setForm(EMPTY);
    load();
  }

  async function remove(id) {
    if (!window.confirm("Delete karna hai?")) return;
    await api(`/jobs/${id}/`, "DELETE");
    load();
  }

  const input = (obj, set, key, type = "text") => (
    <input type={type} placeholder={key} value={obj[key] || ""}
      required={key !== "interview_date"}
      onChange={(e) => set({ ...obj, [key]: e.target.value })} />
  );

  if (!token)
    return (
      <div>
        <h2>Job Tracker Login</h2>
        {input(user, setUser, "username")}
        {input(user, setUser, "password", "password")}
        <button onClick={login}>Login</button>
        <button onClick={register}>Register</button>
        <p>{msg}</p>
      </div>
    );

  return (
    <div>
      <h2>My Applications</h2>
      <button onClick={logout}>Logout</button>

      <form onSubmit={save}>
        {input(form, setForm, "company")}
        {input(form, setForm, "role")}
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          {STATUS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <label> Applied: {input(form, setForm, "applied_date", "date")}</label>
        <label> Interview: {input(form, setForm, "interview_date", "date")}</label>
        <button>{form.id ? "Update" : "Add"}</button>
      </form>

      <input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        {STATUS.map((s) => <option key={s}>{s}</option>)}
      </select>
      <p>{msg}</p>

      <table border="1" cellPadding="6">
        <thead>
          <tr><th>Company</th><th>Role</th><th>Status</th><th>Applied</th><th>Interview</th><th>Action</th></tr>
        </thead>
        <tbody>
          {jobs.map((j) => (
            <tr key={j.id}>
              <td>{j.company}</td><td>{j.role}</td><td>{j.status}</td>
              <td>{j.applied_date}</td><td>{j.interview_date || "-"}</td>
              <td>
                <button onClick={() => setForm(j)}>Edit</button>
                <button onClick={() => remove(j.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}