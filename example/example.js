const fs = require('fs');
const { Landscape } = require('../src');
const path = require('path');
const dataDir = path.join(__dirname, 'data');

const landscape = new Landscape();

landscape.loadJag(fs.readFileSync(path.join(dataDir, 'land63.jag')),
    fs.readFileSync(path.join(dataDir, 'maps63.jag')));
landscape.loadMem(fs.readFileSync(path.join(dataDir, 'land63.mem')),
    fs.readFileSync(path.join(dataDir, 'maps63.mem')));

landscape.parseArchives();

const lumbridge = landscape.sectors[50][50][0];

const tile = lumbridge.tiles[0][0];
console.log(tile.colour, tile.getGameCoords());

const tile2 = landscape.getTileAtGameCoords(126, 1468);
console.log(tile2.getTileDef());

process.stdout.write(lumbridge.toString(true));
fs.writeFileSync(path.join(dataDir, 'sector-lumbridge.png'), lumbridge.toCanvas().toBuffer());

(async () => {
    fs.writeFileSync(path.join(dataDir, 'worldmap.png'), (await landscape.toCanvas({
        points: require(path.join(dataDir, 'map-points.json')),
        objects: require(path.join(dataDir, 'object-locs.json')),
        labels: require(path.join(dataDir, 'map-labels.json'))
    })).toBuffer());
})();
