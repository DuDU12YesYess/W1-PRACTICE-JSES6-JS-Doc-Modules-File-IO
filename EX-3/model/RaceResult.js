import { Duration } from "./Duration.js";
/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {

       // TODO
       /**
        * @type {string}
        * @type {string}
        * @type {number}
        * @private
        */
       participant_id
       sport
       _duration

       
       constructor (participant_id=0, sport="", duration = new Duration()){
          this.participant_id=participant_id
          this.sport=sport
          this._duration=duration
       }
  }