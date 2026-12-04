const urlRegex = require("url-regex");
const leftPad = require("left-pad");
const _ = require("lodash");
const moment = require("moment");
const ms = require("ms");
const useragent = require("useragent");
const uuid = require("uuid/v4");
const parseArgs = require("minimist");

function findLinks(text) {
  return text.match(urlRegex()) || [];
}

function isLink(text) {
  return urlRegex({ exact: true }).test(text);
}

function ticketId(n) {
  return "T-" + leftPad(String(n), 6, "0");
}

function summarise(posts) {
  return _.chain(posts)
    .groupBy("author")
    .mapValues((list) => list.length)
    .value();
}

function age(isoDate, now) {
  return moment(isoDate).from(moment(now));
}

function timeout(text) {
  return ms(text);
}

function browser(uaString) {
  const agent = useragent.parse(uaString);
  return { family: agent.family, major: agent.major, os: agent.os.family };
}

function visitor(uaString) {
  const agent = useragent.parse(uaString);
  return { device: agent.device.family, label: agent.toString() };
}

function newId() {
  return uuid();
}

function options(argv) {
  return parseArgs(argv, { boolean: ["dry"], default: { limit: 10 } });
}

module.exports = { findLinks, isLink, ticketId, summarise, age, timeout, browser, visitor, newId, options };
