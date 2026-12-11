const fs = require('node:fs');
const path = require('node:path');
const validator = require('gltf-validator');
const file = process.argv[2] || path.join(__dirname, '../../deliverables/access/claim-trace.glb');
validator.validateBytes(new Uint8Array(fs.readFileSync(file)), {uri: path.basename(file), maxIssues: 800}).then(report => {
  if (process.env.GLTF_REPORT) fs.writeFileSync(process.env.GLTF_REPORT, JSON.stringify(report,null,2));
  console.log(JSON.stringify({errors: report.issues.numErrors, warnings: report.issues.numWarnings, infos: report.issues.numInfos, sample: report.issues.messages.filter(w=>w.severity<2).slice(0,4)}));
  if (report.issues.numErrors) process.exitCode=1;
});
