/* Pothrekha — career path registry.
   Each path file calls POTHIK.add({...}). A path has:
   id, name, short, tagline, forWho, jobs[], time, color, stages{1,2,3: description},
   phases[{s, k, t, d, days[{t, g, h, why, tasks[[text, link|null, note]], terms[[term, meaning]], fix?}]}] */
window.POTHIK={paths:[],add(p){this.paths.push(p);}};
