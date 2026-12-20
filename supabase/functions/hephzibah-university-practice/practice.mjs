const ranges = {
  'EE101-M1': [[0,24],[0.1,100]],
  'EE101-M2': [[0,24],[1,1e6],[1,1e6]],
  'EE101-M3': [[0,24],[0.1,100],[0.1,100],[0,1]],
  'EE101-M4': [[0,24]]
};
export function clean(module, data) {
  const limits = ranges[module];
  const divider = module === 'EE101-M2';
  const format = divider ? 'hbu.ee101.m2.practice/1' : 'hbu.ee101.experiment/1';
  const number = Number(module.slice(-1));
  if (!Object.hasOwn(ranges,module) || data?.format !== format ||
      data.module !== (divider ? module : number)) throw Error();
  const rows = divider ? data.readings : data.trials;
  if (!Array.isArray(rows) || rows.length > 12) throw Error();
  const trials = rows.map(row => {
    const {values, prediction} = row;
    if (!Array.isArray(values) || values.length !== limits.length ||
        !values.every((v,i) => Number.isFinite(v) && v >= limits[i][0] && v <= limits[i][1]) ||
        (number === 3 && !Number.isInteger(values[3])) ||
        (number === 4 && Math.abs(values[0]*100 - Math.round(values[0]*100)) >= 1e-8) ||
        !Number.isFinite(prediction) || (divider && (prediction < 0 || prediction > 24))) throw Error();
    return {values,prediction};
  });
  const notes = divider ? data.notes : [data.note];
  if (!Array.isArray(notes) || notes.length !== (divider ? 3 : 1) ||
      !notes.every(s => typeof s === 'string' && !s.includes('\0') &&
        s.length <= (divider ? 1200 : 1600))) throw Error();
  // Only persist learner inputs. Each lab recomputes results on import.
  return divider ? {format,module,readings:trials,notes} :
    {format,module:number,trials,note:notes[0]};
}
