const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

// Get: /trips - lists all trips
// Regardless of outcome, response must include HTML status code
// and JSON message to the requestion client
const tripsList = async (req, res) => {
    const q = await Model
    .find({}) // No filter, return all records
    .exec();

    // Uncomment the following line to show results of querey
    // on the console
    // console.log(q);

    if(!q)
    { // Database query returned no data
        return res
        .status(404)
        .json({ message: "No trips found" });
    } else { // Return resulting trip list
        return res
        .status(200)
        .json(q);
    }

};

module.exports = {
    tripsList
};

// Get: /trips/:tripid - returns a single trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requestion client
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .find({'code' : req.params.tripCode })
        .exec();

        // Uncomment the following line to show results of querey
        // on the console
        // console.log(q);

    if(!q)
    { // Database query returned no data
        return res
            .status(404)
            .json(err);
    } else { // Return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};

const tripsAddTrip = async (req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    const q = await newTrip.save();

    if(!q)
    { // Database query returned no data
        return res
            .status(404)
            .json({ message: "Trip not added" });
    } else { // Return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip
};

// PUT: /trips/:tripCode - Updates an existing Trip
// Regardless of outcome, response must include HTTP status code
// and JSON message to the requesting client
const tripsUpdateTrip = async (req, res) => {
  // Uncomment for debugging
  // console.log(req.params);
  // console.log(req.body);

  try {
    const q = await Model.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
      },
      { new: true } // Return the updated document instead of the old one
    ).exec();

    if (!q) {
      // Database returned no data
      return res
        .status(404)
        .json({ message: `Trip not found with code ${req.params.tripCode}` });
    }

    // Uncomment to show results of operation on the console
    // console.log(q);

    // Return resulting updated trip
    return res.status(200).json(q);
  } catch (err) {
    return res.status(400).json(err);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip
};
