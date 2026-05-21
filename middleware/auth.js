const jwt = require('jsonwebtoken');

const auth = async (req, res, next) => {

    try {

        // get token from header
        const token = req.header("Authorization");

        if (!token) {

            return res.send("Access denied");

        }

        // verify token
        const verified = jwt.verify(token, "secretkey");

        // save user id
        req.user = verified.id;

        next();

    } catch (err) {

        res.send("Invalid token");

    }

}

module.exports = auth;