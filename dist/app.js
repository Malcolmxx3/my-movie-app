"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
require("express-async-errors");
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
// security modules
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
// project modules
const connect_1 = require("./db/connect");
const movieRoute_1 = __importDefault(require("./routes/movieRoute"));
const not_found_1 = require("./middleware/not-found");
const error_middleware_1 = require("./middleware/error-middleware");
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: false }));
app.use((0, cors_1.default)());
app.use((0, morgan_1.default)('tiny'));
app.use('/api/v1/trendingMovies', movieRoute_1.default);
app.use(express_1.default.static(process.cwd() + '/public'));
console.log(process.cwd());
app.get('*', (req, res) => {
    res.sendFile(process.cwd() + '/public/index.html');
});
// error middlewares
app.use(not_found_1.notFound);
app.use(error_middleware_1.errorMiddleware);
const port = process.env.PORT || 3000;
const start = async () => {
    try {
        if (process.env.MONGO_URI) {
            await (0, connect_1.connectDB)(process.env.MONGO_URI);
        }
        app.listen(port, () => console.log(`Server listening on port: ${port}`));
    }
    catch (err) {
        console.log(err);
    }
};
start();
