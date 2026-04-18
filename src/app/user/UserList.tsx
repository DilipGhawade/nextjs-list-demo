"use client";

import { useState } from "react";
import { User } from "./page";

export default function UserList({ users }: { users: User[] }) {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="grid gap-4">
      {users.map((user) => (
        <div
          key={user.id}
          className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
        >
          {/* Header */}
          <div
            className="cursor-pointer flex justify-between items-center"
            onClick={() => toggle(user.id)}
          >
            <div>
              <h2 className="text-lg font-semibold">{user.name}</h2>
              <p className="text-gray-600 text-sm">{user.email}</p>
            </div>

            <span className="text-sm text-blue-500">
              {openId === user.id ? "Hide" : "Show"}
            </span>
          </div>

          {/* Expandable Address */}
          {openId === user.id && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-700">
              <p>
                <strong>Street:</strong> {user.address.street}
              </p>
              <p>
                <strong>Suite:</strong> {user.address.suite}
              </p>
              <p>
                <strong>City:</strong> {user.address.city}
              </p>
              <p>
                <strong>Zipcode:</strong> {user.address.zipcode}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
