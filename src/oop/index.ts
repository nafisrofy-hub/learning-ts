import { Motor } from "./Montor";

const matic = new Motor("Honda vario", "merah", 160) ;
const matic2 = new Motor("Yemaha fazzie", "biru",133);

matic.nyalakanMesin();
matic.cekMesin();

console.log("============================")

matic2.nyalakanMesin();
matic2.cekMesin();