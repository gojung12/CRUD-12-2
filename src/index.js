import express from "express";
import userRouter from "./router/userRouter.js";
import router from "./router/indexRouter.js";
import morgan from "morgan";

const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/v1/users", userRouter);
app.use(router);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
