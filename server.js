const express = require("express");
const salesRouter = require("./routers/salesrouters");

const app = express();

app.use(express.json());
app.use("/sales", salesRouter);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});