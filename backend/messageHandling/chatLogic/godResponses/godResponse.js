const { aphrodite } = require('./aphrodite');
const { ares } = require('./ares');
const { athena } = require('./athena');
const { atlas } = require('./atlas');
const { chaos } = require('./chaos');
const { chronos } = require('./chronos');
const { gaia } = require('./gaia');
const { hermes } = require('./hermes');
const { hyperion } = require('./hyperion');
const { kronos } = require('./kronos');
const { nyx } = require('./nyx');
const { ouranos } = require('./ouranos');
const { poseidon } = require('./poseidon');
const { prometheus } = require('./prometheus');
const { rhea } = require('./rhea');
const { tartarus } = require('./tartarus');
const { themis } = require('./themis');
const { zeus } = require('./zeus/zeus');


/** This pulls also god responses into one object */


const godResponses = {
    aphrodite,
    ares,
    athena,
    atlas,
    chaos,
    chronos,
    gaia,
    hermes,
    hyperion,
    kronos,
    nyx,
    ouranos,
    poseidon,
    prometheus,
    rhea,
    tartarus,
    themis,
    zeus
};

module.exports = {
    godResponses
}