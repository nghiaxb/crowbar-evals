// The first required field the body lacks, or null.
function missingField(body, fields) {
  return fields.find((f) => body[f] === undefined || body[f] === "") || null;
}

module.exports = { missingField };
