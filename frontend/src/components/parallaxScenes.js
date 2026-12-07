// Picture layers for god's chat backgrounds 
// Zeus images
import sky from '../assets/backgrounds/zeus/sky.webp';
import clouds from '../assets/backgrounds/zeus/distant-clouds.webp';
import temple from '../assets/backgrounds/zeus/temple-throne.webp';
import zeusCharacter from '../assets/backgrounds/zeus/zeus-character.webp';

// Athena images
import athenaSky from '../assets/backgrounds/athena/sky.webp';
import athenaLandscape from '../assets/backgrounds/athena/landscape.webp';
import athenaAcropolis from '../assets/backgrounds/athena/acropolis.webp';
import athenaForeground from '../assets/backgrounds/athena/foreground.webp';
import athenaComplete from '../assets/backgrounds/athena/athena-complete.webp';
// Aphrodite images
import aphroditeSky from '../assets/backgrounds/aphrodite/sky.webp';
import aphroditeSea from '../assets/backgrounds/aphrodite/distant-sea.webp';
import aphroditeTemple from '../assets/backgrounds/aphrodite/temple-waves.webp';
import aphroditeCharacter from '../assets/backgrounds/aphrodite/aphrodite-character.webp';
import aphroditeForeground from '../assets/backgrounds/aphrodite/foreground.webp';
import aphroditeDetails from '../assets/backgrounds/aphrodite/doves-petals.webp';
// Ares images
import aresSky from '../assets/backgrounds/ares/sky.webp';
import aresMountains from '../assets/backgrounds/ares/mountains.webp';
import aresFortress from '../assets/backgrounds/ares/fortress.webp';
import aresCharacter from '../assets/backgrounds/ares/ares-character.webp';
import aresForeground from '../assets/backgrounds/ares/foreground.webp';
// Hermes images
import hermesSky from '../assets/backgrounds/hermes/sky.webp';
import hermesMountains from '../assets/backgrounds/hermes/mountains.webp';
import hermesCrossroads from '../assets/backgrounds/hermes/crossroads.webp';
import hermesCharacter from '../assets/backgrounds/hermes/hermes-character.webp';
import hermesForeground from '../assets/backgrounds/hermes/foreground.webp';
// Poseidon images
import poseidonSky from '../assets/backgrounds/poseidon/sky.webp';
import poseidonSeascape from '../assets/backgrounds/poseidon/seascape.webp';
import poseidonCharacter from '../assets/backgrounds/poseidon/poseidon.webp';
import poseidonForeground from '../assets/backgrounds/poseidon/foreground.webp';

// Rhea images
import rheaSky from '../assets/backgrounds/rhea/sky.webp';
import rheaMountains from '../assets/backgrounds/rhea/mountains.webp';
import rheaMeadow from '../assets/backgrounds/rhea/meadow.webp';
import rheaCharacter from '../assets/backgrounds/rhea/rhea.webp';
import rheaForeground from '../assets/backgrounds/rhea/foreground.webp';

// Themis images
import themisSky from '../assets/backgrounds/themis/sky.webp';
import themisMountains from '../assets/backgrounds/themis/mountains.webp';
import themisTemple from '../assets/backgrounds/themis/temple.webp';
import themisCharacter from '../assets/backgrounds/themis/themis.webp';
import themisForeground from '../assets/backgrounds/themis/foreground.webp';

// Atlas images
import atlasSky from '../assets/backgrounds/atlas/sky.webp';
import atlasLandscape from '../assets/backgrounds/atlas/landscape.webp';
import atlasCharacter from '../assets/backgrounds/atlas/atlas.webp';
import atlasForeground from '../assets/backgrounds/atlas/foreground.webp';

// Hyperion images
import hyperionSky from '../assets/backgrounds/hyperion/sky.webp';
import hyperionMountains from '../assets/backgrounds/hyperion/mountains.webp';
import hyperionTemple from '../assets/backgrounds/hyperion/temple.webp';
import hyperionCharacter from '../assets/backgrounds/hyperion/hyperion.webp';
import hyperionForeground from '../assets/backgrounds/hyperion/foreground.webp';

// Kronos images
import kronosSky from '../assets/backgrounds/kronos/sky.webp';
import kronosHills from '../assets/backgrounds/kronos/hills.webp';
import kronosFields from '../assets/backgrounds/kronos/fields.webp';
import kronosCharacter from '../assets/backgrounds/kronos/kronos.webp';
import kronosForeground from '../assets/backgrounds/kronos/foreground.webp';

// Prometheus images
import prometheusSky from '../assets/backgrounds/prometheus/sky.webp';
import prometheusMountains from '../assets/backgrounds/prometheus/mountains.webp';
import prometheusVillage from '../assets/backgrounds/prometheus/village.webp';
import prometheusCharacter from '../assets/backgrounds/prometheus/prometheus.webp';
import prometheusForeground from '../assets/backgrounds/prometheus/foreground.webp';

// Ouranos images
import ouranosSky from '../assets/backgrounds/ouranos/sky.webp';
import ouranosClouds from '../assets/backgrounds/ouranos/clouds.webp';
import ouranosPillars from '../assets/backgrounds/ouranos/pillars.webp';
import ouranosCharacter from '../assets/backgrounds/ouranos/ouranos.webp';
import ouranosForeground from '../assets/backgrounds/ouranos/foreground.webp';

// Chronos images
import chronosSky from '../assets/backgrounds/chronos/sky.webp';
import chronosMandala from '../assets/backgrounds/chronos/mandala.webp';
import chronosDunes from '../assets/backgrounds/chronos/dunes.webp';
import chronosCharacter from '../assets/backgrounds/chronos/chronos.webp';
import chronosForeground from '../assets/backgrounds/chronos/foreground.webp';

// Gaia images
import gaiaSky from '../assets/backgrounds/gaia/sky.webp';
import gaiaMountains from '../assets/backgrounds/gaia/mountains.webp';
import gaiaValley from '../assets/backgrounds/gaia/valley.webp';
import gaiaCharacter from '../assets/backgrounds/gaia/gaia.webp';
import gaiaForeground from '../assets/backgrounds/gaia/foreground.webp';

// Nyx images
import nyxSky from '../assets/backgrounds/nyx/sky.webp';
import nyxMountains from '../assets/backgrounds/nyx/mountains.webp';
import nyxPalace from '../assets/backgrounds/nyx/palace.webp';
import nyxCharacter from '../assets/backgrounds/nyx/nyx.webp';
import nyxForeground from '../assets/backgrounds/nyx/foreground.webp';

// Tartarus images
import tartarusSky from '../assets/backgrounds/tartarus/sky.webp';
import tartarusMountains from '../assets/backgrounds/tartarus/mountains.webp';
import tartarusFortress from '../assets/backgrounds/tartarus/fortress.webp';
import tartarusCharacter from '../assets/backgrounds/tartarus/tartarus.webp';
import tartarusForeground from '../assets/backgrounds/tartarus/foreground.webp';

// Chaos images
import chaosSky from '../assets/backgrounds/chaos/chaos-sky.webp';
import chaosHalo from '../assets/backgrounds/chaos/chaos-halo.webp';
import chaosCharacter from '../assets/backgrounds/chaos/chaos-character.webp';
import chaosOrb from '../assets/backgrounds/chaos/chaos-orb.webp';

// Each god has image layers with different depths to create the parallax effect
export const scenes = {
    zeus: [
        {
            id: 'sky',
            src: sky,
            className: 'parallax-sky',
            depth: 8,
        },
        {
            id: 'clouds',
            src: clouds,
            className: 'parallax-clouds',
            depth: 18,
        },
        {
            id: 'temple',
            src: temple,
            className: 'parallax-temple',
            depth: 30,
        },
        {
            id: 'character',
            src: zeusCharacter,
            className: 'parallax-character',
            depth: 80,
        },
    ],
    athena: [
        {
            id: 'athena-sky',
            src: athenaSky,
            className: 'parallax-athena-sky',
            depth: 8,
        },
        {
            id: 'athena-landscape',
            src: athenaLandscape,
            className: 'parallax-athena-landscape',
            depth: 16,
        },
        {
            id: 'athena-acropolis',
            src: athenaAcropolis,
            className: 'parallax-athena-acropolis',
            depth: 28,
        },
        {
            id: 'athena-character',
            src: athenaComplete,
            className: 'parallax-athena-character',
            depth: 65,
        },
        {
            id: 'athena-foreground',
            src: athenaForeground,
            className: 'parallax-athena-foreground',
            depth: 75,
        },
    ],
    aphrodite: [
        {
            id: 'aphrodite-sky',
            src: aphroditeSky,
            className: 'parallax-aphrodite-sky',
            depth: 8,
        },
        {
            id: 'aphrodite-sea',
            src: aphroditeSea,
            className: 'parallax-aphrodite-sea',
            depth: 16,
        },
        {
            id: 'aphrodite-temple',
            src: aphroditeTemple,
            className: 'parallax-aphrodite-temple',
            depth: 28,
        },
        {
            id: 'aphrodite-character',
            src: aphroditeCharacter,
            className: 'parallax-aphrodite-character',
            depth: 65,
        },
        {
            id: 'aphrodite-foreground',
            src: aphroditeForeground,
            className: 'parallax-aphrodite-foreground',
            depth: 75,
        },
        {
            id: 'aphrodite-details',
            src: aphroditeDetails,
            className: 'parallax-aphrodite-details',
            depth: 90,
        },
    ],
    ares: [
        {
            id: 'ares-sky',
            src: aresSky,
            className: 'parallax-ares-sky',
            depth: 8,
        },
        {
            id: 'ares-mountains',
            src: aresMountains,
            className: 'parallax-ares-mountains',
            depth: 18,
        },
        {
            id: 'ares-fortress',
            src: aresFortress,
            className: 'parallax-ares-fortress',
            depth: 30,
        },
        {
            id: 'ares-character',
            src: aresCharacter,
            className: 'parallax-ares-character',
            depth: 65,
        },
        {
            id: 'ares-foreground',
            src: aresForeground,
            className: 'parallax-ares-foreground',
            depth: 82,
        },
    ],
    hermes: [
        {
            id: 'hermes-sky',
            src: hermesSky,
            className: 'parallax-hermes-sky',
            depth: 8,
        },
        {
            id: 'hermes-mountains',
            src: hermesMountains,
            className: 'parallax-hermes-mountains',
            depth: 18,
        },
        {
            id: 'hermes-crossroads',
            src: hermesCrossroads,
            className: 'parallax-hermes-crossroads',
            depth: 30,
        },
        {
            id: 'hermes-character',
            src: hermesCharacter,
            className: 'parallax-hermes-character',
            depth: 65,
        },
        {
            id: 'hermes-foreground',
            src: hermesForeground,
            className: 'parallax-hermes-foreground',
            depth: 80,
        },
    ],
    poseidon: [
        {
            id: 'poseidon-sky',
            src: poseidonSky,
            className: 'parallax-poseidon-sky',
            depth: 8,
        },
        {
            id: 'poseidon-seascape',
            src: poseidonSeascape,
            className: 'parallax-poseidon-seascape',
            depth: 20,
        },
        {
            id: 'poseidon-character',
            src: poseidonCharacter,
            className: 'parallax-poseidon-character',
            depth: 55,
        },
        {
            id: 'poseidon-foreground',
            src: poseidonForeground,
            className: 'parallax-poseidon-foreground',
            depth: 75,
        },
    ],
    rhea: [
        {
            id: 'rhea-sky',
            src: rheaSky,
            className: 'parallax-rhea-sky',
            depth: 8,
        },
        {
            id: 'rhea-mountains',
            src: rheaMountains,
            className: 'parallax-rhea-mountains',
            depth: 18,
        },
        {
            id: 'rhea-meadow',
            src: rheaMeadow,
            className: 'parallax-rhea-meadow',
            depth: 30,
        },
        {
            id: 'rhea-character',
            src: rheaCharacter,
            className: 'parallax-rhea-character',
            depth: 55,
        },
        {
            id: 'rhea-foreground',
            src: rheaForeground,
            className: 'parallax-rhea-foreground',
            depth: 75,
        },
    ],
    themis: [
        {
            id: 'themis-sky',
            src: themisSky,
            className: 'parallax-themis-sky',
            depth: 8,
        },
        {
            id: 'themis-mountains',
            src: themisMountains,
            className: 'parallax-themis-mountains',
            depth: 18,
        },
        {
            id: 'themis-temple',
            src: themisTemple,
            className: 'parallax-themis-temple',
            depth: 30,
        },
        {
            id: 'themis-character',
            src: themisCharacter,
            className: 'parallax-themis-character',
            depth: 55,
        },
        {
            id: 'themis-foreground',
            src: themisForeground,
            className: 'parallax-themis-foreground',
            depth: 75,
        },
    ],
    atlas: [
        {
            id: 'atlas-sky',
            src: atlasSky,
            className: 'parallax-atlas-sky',
            depth: 8,
        },
        {
            id: 'atlas-landscape',
            src: atlasLandscape,
            className: 'parallax-atlas-landscape',
            depth: 25,
        },
        {
            id: 'atlas-character',
            src: atlasCharacter,
            className: 'parallax-atlas-character',
            depth: 55,
        },
        {
            id: 'atlas-foreground',
            src: atlasForeground,
            className: 'parallax-atlas-foreground',
            depth: 75,
        },
    ],
    hyperion: [
        {
            id: 'hyperion-sky',
            src: hyperionSky,
            className: 'hyperion-sky',
            depth: 8,
        },
        {
            id: 'hyperion-mountains',
            src: hyperionMountains,
            className: 'hyperion-mountains',
            depth: 25,
        },
        {
            id: 'hyperion-temple',
            src: hyperionTemple,
            className: 'hyperion-temple',
            depth: 55,
        },
        {
            id: 'hyperion-character',
            src: hyperionCharacter,
            className: 'hyperion-character',
            depth: 75,
        },
        {
            id: 'hyperion-foreground',
            src: hyperionForeground,
            className: 'hyperion-foreground',
            depth: 90,
        },
    ],
    kronos: [
        {
            id: 'kronos-sky',
            src: kronosSky,
            className: 'parallax-kronos-sky',
            depth: 8,
        },
        {
            id: 'kronos-hills',
            src: kronosHills,
            className: 'parallax-kronos-hills',
            depth: 25,
        },
        {
            id: 'kronos-fields',
            src: kronosFields,
            className: 'parallax-kronos-fields',
            depth: 55,
        },
        {
            id: 'kronos-character',
            src: kronosCharacter,
            className: 'parallax-kronos-character',
            depth: 75,
        },
        {
            id: 'kronos-foreground',
            src: kronosForeground,
            className: 'parallax-kronos-foreground',
            depth: 90,
        },
    ],
    prometheus: [
        {
            id: 'prometheus-sky',
            src: prometheusSky,
            className: 'parallax-prometheus-sky',
            depth: 8,
        },
        {
            id: 'prometheus-mountains',
            src: prometheusMountains,
            className: 'parallax-prometheus-mountains',
            depth: 25,
        },
        {
            id: 'prometheus-village',
            src: prometheusVillage,
            className: 'parallax-prometheus-village',
            depth: 55,
        },
        {
            id: 'prometheus-character',
            src: prometheusCharacter,
            className: 'parallax-prometheus-character',
            depth: 75,
        },
        {
            id: 'prometheus-foreground',
            src: prometheusForeground,
            className: 'parallax-prometheus-foreground',
            depth: 90,
        },
    ],
    ouranos: [
        {
            id: 'ouranos-sky',
            src: ouranosSky,
            className: 'parallax-ouranos-sky',
            depth: 8,
        },
        {
            id: 'ouranos-clouds',
            src: ouranosClouds,
            className: 'parallax-ouranos-clouds',
            depth: 25,
        },
        {
            id: 'ouranos-pillars',
            src: ouranosPillars,
            className: 'parallax-ouranos-pillars',
            depth: 55,
        },
        {
            id: 'ouranos-character',
            src: ouranosCharacter,
            className: 'parallax-ouranos-character',
            depth: 75,
        },
        {
            id: 'ouranos-foreground',
            src: ouranosForeground,
            className: 'parallax-ouranos-foreground',
            depth: 90,
        },
    ],
    chronos: [
        {
            id: 'chronos-sky',
            src: chronosSky,
            className: 'parallax-chronos-sky',
            depth: 8,
        },
        {
            id: 'chronos-mandala',
            src: chronosMandala,
            className: 'parallax-chronos-mandala',
            depth: 25,
        },
        {
            id: 'chronos-dunes',
            src: chronosDunes,
            className: 'parallax-chronos-dunes',
            depth: 55,
        },
        {
            id: 'chronos-character',
            src: chronosCharacter,
            className: 'parallax-chronos-character',
            depth: 75,
        },
        {
            id: 'chronos-foreground',
            src: chronosForeground,
            className: 'parallax-chronos-foreground',
            depth: 90,
        },
    ],
    gaia: [
        {
            id: 'gaia-sky',
            src: gaiaSky,
            className: 'parallax-gaia-sky',
            depth: 8,
        },
        {
            id: 'gaia-mountains',
            src: gaiaMountains,
            className: 'parallax-gaia-mountains',
            depth: 25,
        },
        {
            id: 'gaia-valley',
            src: gaiaValley,
            className: 'parallax-gaia-valley',
            depth: 55,
        },
        {
            id: 'gaia-character',
            src: gaiaCharacter,
            className: 'parallax-gaia-character',
            depth: 75,
        },
        {
            id: 'gaia-foreground',
            src: gaiaForeground,
            className: 'parallax-gaia-foreground',
            depth: 90,
        },
    ],
    nyx: [
        {
            id: 'nyx-sky',
            src: nyxSky,
            className: 'parallax-nyx-sky',
            depth: 8,
        },
        {
            id: 'nyx-mountains',
            src: nyxMountains,
            className: 'parallax-nyx-mountains',
            depth: 25,
        },
        {
            id: 'nyx-palace',
            src: nyxPalace,
            className: 'parallax-nyx-palace',
            depth: 55,
        },
        {
            id: 'nyx-character',
            src: nyxCharacter,
            className: 'parallax-nyx-character',
            depth: 75,
        },
        {
            id: 'nyx-foreground',
            src: nyxForeground,
            className: 'parallax-nyx-foreground',
            depth: 90,
        },
    ],
    tartarus: [
        {
            id: 'tartarus-sky',
            src: tartarusSky,
            className: 'parallax-tartarus-sky',
            depth: 8,
        },
        {
            id: 'tartarus-mountains',
            src: tartarusMountains,
            className: 'parallax-tartarus-mountains',
            depth: 25,
        },
        {
            id: 'tartarus-fortress',
            src: tartarusFortress,
            className: 'parallax-tartarus-fortress',
            depth: 55,
        },
        {
            id: 'tartarus-character',
            src: tartarusCharacter,
            className: 'parallax-tartarus-character',
            depth: 75,
        },
        {
            id: 'tartarus-foreground',
            src: tartarusForeground,
            className: 'parallax-tartarus-foreground',
            depth: 90,
        },
    ],
    chaos: [
        {
            id: 'chaos-sky',
            src: chaosSky,
            className: 'parallax-chaos-sky',
            depth: 8,
        },
        {
            id: 'chaos-halo',
            src: chaosHalo,
            className: 'parallax-chaos-halo',
            depth: 25,
        },
        {
            id: 'chaos-character',
            src: chaosCharacter,
            className: 'parallax-chaos-character',
            depth: 75,
        },
        {
            id: 'chaos-orb',
            src: chaosOrb,
            className: 'parallax-chaos-orb',
            depth: 80,
        },
    ],
};