const fs = require('fs');

function setup_env_variables(config) {
    console.log(`[env.js]: environment = ${process.env.NODE_MODE}`);
    const env_file = `./config/env/.env.${process.env.NODE_MODE}`;
    console.log(`[env.js]: injecting data from '${env_file}'`);

    if (!fs.existsSync(env_file)) {
        console.error(`[env.js]: .env file does not exist at path '${env_file}'`);
        return;
    }

    const settings = require('dotenv').config({
        path: env_file,
    });

    for (var i = 0; i < config.plugins.length; i++) {
        const plug = config.plugins[i];
        if (plug.definitions) {
            const injected = Object.keys(settings.parsed).reduce((obj, key) => {
                console.log(`[env.js]: injecting ${key} = ${settings.parsed[key]}`);
                obj[`process.env.${key}`] = JSON.stringify(settings.parsed[key]);
                return obj;
            }, {});
            plug.definitions = { ...plug.definitions, ...injected };
        }
    }
}
module.exports = setup_env_variables;