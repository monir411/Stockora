import { app } from "./app";
import { prisma } from "./lib/prisma";
import userRouter from "./module/Routes/user.route";
const port = 5000;

app.get('/', (req, res) => {
    res.send('Server is synced!');
});

app.use('/user', userRouter)

app.listen(port, async () => {
    await prisma.$connect();

    console.log(`Example app listening on port ${port}`);
});