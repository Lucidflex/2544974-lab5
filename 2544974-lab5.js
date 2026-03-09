const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Your routes here

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


let books = [];

// get whoami
app.get('/whoami', (req, res) => {
    res.status(200).json({
        studentNumber: "2544974"
    });
});

//get books
app.get('/books', (req , res) => {
    res.status(200).json(books);
});

//get book by ID
app.get('/books/:id', (req , res) => {
    const book = books.find(b => b.id ==req.params.id );
     if (!books){
        return res.status(404).json({error :"Book not found"})
    };
    res.status(200).json(books);
});

//post books
app.post('/books', (req,res)=> {
    const { id,title,details } = req.body

    if (!id || !title){
        return res.status(404).json({error : "Missing required fields"})
    }
    const newBook = {
        id,
        title,
        details : details || []
    };
    books.push(newBook);
    res.status(201).json(newBook);
})
//put update books/:id
app.put('/books/:id', (req , res) => {
    const book = books.find(b => b.id ==req.params.id );

    if (!books){
        return res.status(404).json({error :"Book not found"})
    };
    if(req.body.title){
        book.title = req.body.title;
    }
    res.status(200).json(books);
});
// delete book 
app.delete('/books/:id', (req , res) => {
    const index = books.findIndex(b => b.id ==req.params.id );
    if (index === -1){
        return res.status(404).json({error :"Book not found"})
    };
    books.splice(index,1);
    res.status(200).json({Message : "Book Deleted"});
});
//post /books/:id/details
app.post('/books/:id/details', (req , res) => {
    const book = books.find(b => b.id ==req.params.id );

    if (!books){
        return res.status(404).json({error :"Book not found"})
    };
    const {id, author ,genre , publicationYear} = req.body;

    const newDetail = {id, author ,genre , publicationYear}
    book.details.push(newDetail);
    res.status(201).json(books);
});
app.delete('/books/:id/details/:detailId', (req , res) => {
    const book = books.find(b => b.id ==req.params.id );
    const index = books.findIndex(b => b.id ==req.params.id );

    if (!books){
        return res.status(404).json({error :"Book not found"})
    };

    if (index === -1){
        return res.status(404).json({error :"Book not found"})
    };
    books.splice(index,1);
    res.status(200).json(book);
});
