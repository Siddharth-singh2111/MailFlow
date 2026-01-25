import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import "./workers/followup.worker";

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
