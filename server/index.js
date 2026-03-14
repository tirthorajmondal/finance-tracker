const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const port = process.env.PORT || 5000;
const app = express();
const mongoURI = process.env.MONGO_URI;

const client = new MongoClient(mongoURI, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});


// middlewares
app.use(cors());
app.use(express.json());

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();

        const db = client.db('financeTracker');
        const expensesCollection = db.collection('expenses');
        const incomeCollection = db.collection('income');

        //expense routes
        app.post('/expenses', async (req, res) => {
            const expense = req.body;
            // console.log(expense);
            const result = await expensesCollection.insertOne(expense);
            res.send(result);
        });

        app.get('/expenses', async (req, res) => {
            const result = await expensesCollection.find().toArray();
            res.send(result);
        });






        // income routes
        app.post('/earnings', async (req, res) => {
            const income = req.body;
            const result = await incomeCollection.insertOne(income);
            res.send(result);
        });

        app.get('/earnings', async (req, res) => {
            const result = await incomeCollection.find().toArray();
            res.send(result);
        });




        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);



app.get('/', (req, res) => {
    res.send('finance tracker server is running');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
