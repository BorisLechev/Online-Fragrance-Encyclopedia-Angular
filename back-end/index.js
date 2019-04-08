let env = process.env.NODE_ENV || 'development';

const app = require('express')();
const port = 9999;

require('./config/database')();
require('./config/express')(app);
require('./config/routes')(app);
require('./config/passport')();

app.listen(port, () => {
    console.log(`Server listening on port: ${port}`);
});