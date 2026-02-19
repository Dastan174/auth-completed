import createApi from "./createApi";

const app = createApi();
const port = 5000;

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}
//? расширение глобально

app.listen(port, () => {
  console.log(`server is on http://localhost:${port}`);
});
