"use client";

import { useState } from "react";

export function CreateEventForm() {
  const [d, setD] = useState("");
  const [capacity, setCapacity] = useState(30);

  async function handleSubmit() {
    // Thiếu kiểm tra capacity <= 0 -> gửi lên API sẽ lỗi
    await fetch("/api/events", {
      method: "POST",
      body: JSON.stringify({ eventDate: d, capacity }),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="date" value={d} onChange={(e) => setD(e.target.value)} />
      <input type="number" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} />
      <button type="submit">Tạo sự kiện</button>
    </form>
  );
}
