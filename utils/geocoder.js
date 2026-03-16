const NodeGeocoder = require("node-geocoder");

const options = {
  provider: 'mapbox',
  apiKey: process.env.MAPBOX_TOKEN, // set this in your .env file
  formatter: null
};

const geocoder = NodeGeocoder(options);

module.exports = geocoder;
