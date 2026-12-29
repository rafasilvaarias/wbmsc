import { defineTrack} from "$lib/engine";
import schema from "../schemas/drums.json";
import { type Plan } from "../plan";

export const five = defineTrack({
  schema,
  gain: 1,
  pan: null,
  eq: null,
  reverb: 0.1,
  seq: { off: 0, a:1, b:3 }, // metaSequence indices

  mutations: (rng, plan: Plan) => {
    const muts = [
      ...plan.five
    ];

    return muts;
  },
  
});
