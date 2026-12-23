import type {MonthRegistry} from "./episode-types";
import {episodes as december2026Episodes} from "../content/2026-12";
import {episodes as january2027Episodes} from "../content/2027-01";

export const monthRegistries: MonthRegistry[] = [
  {month: "2026-12", episodes: december2026Episodes},
  {month: "2027-01", episodes: january2027Episodes},
];
