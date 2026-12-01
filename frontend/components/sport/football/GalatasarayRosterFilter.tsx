"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./Galatasaray.module.css";

interface RosterGroup {
  label: string;
  players: { id: string; name: string; number: number | null; card: ReactNode }[];
}

function searchKey(value: string) {
  return value.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i");
}

export function GalatasarayRosterFilter({ groups, search, empty }: {
  groups: RosterGroup[];
  search: string;
  empty: string;
}) {
  const [query, setQuery] = useState("");
  const searchId = useId();
  const term = searchKey(query.trim());
  const filtered = groups.map(({ label, players }) => ({
    label,
    players: players.filter((player) => searchKey(`${player.name} ${player.number ?? ""}`).includes(term)),
  })).filter((group) => group.players.length);

  return (
    <>
      <div className={styles.rosterSearch}>
        <label htmlFor={searchId}>{search}</label>
        <input id={searchId} type="search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      {filtered.length === 0 && <p role="status">{empty}</p>}
      {filtered.map((group) => (
        <div key={group.label} className={styles.rosterGroup}>
          <h3>{group.label} <span>{group.players.length}</span></h3>
          <ul className={styles.rosterGrid}>
            {group.players.map(({ id, card }) => <li key={id}>{card}</li>)}
          </ul>
        </div>
      ))}
    </>
  );
}
