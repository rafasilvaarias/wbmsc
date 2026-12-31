import { test, expect } from "vitest";
import { writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { buildPiece, createRng } from "$lib/engine";
import { piece as something } from "../routes/(tracks)/something-to-say/piece";
import { piece as limbs } from "../routes/(tracks)/limbs/piece";
import { piece as mekano } from "../routes/(tracks)/mechano-faktura/piece";
import { piece as persons } from "../routes/(tracks)/persons/piece";

const pieces: any = { something, limbs, mekano, persons };
const N = 1000;

function fingerprint(piece: any, seed: number) {
  const b = buildPiece(piece, seed);
  const data = JSON.stringify([b.sched.events(), b.schemas, b.beatTime, b.rng()]);
  return createHash("sha256").update(data).digest("hex");
}

test("same seed, same build", () => {
  const sampler = createRng(1);
  const rows: string[] = [];
  for (let n = 0; n < N; n++) {
    const seed = sampler.int(1, 11_881_376);
    for (const name in pieces) {
      const first = fingerprint(pieces[name], seed);
      fingerprint(pieces[name], seed + 1); // try to pollute state
      expect(fingerprint(pieces[name], seed), `${name} #${seed}`).toBe(first);
      rows.push(`${seed},${name},${first}`);
    }
  }
  writeFileSync("repro.csv", rows.join("\n"));
}, 600_000);