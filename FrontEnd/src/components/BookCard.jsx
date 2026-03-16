import { Link } from "react-router-dom"



function BookCard({book}) {
    return (
        <div >
            
            <h3>Titre: {book.title}</h3>
            <h3>Auteur:{book.author}</h3>
            <h3>Prix: {book.price}</h3>
            
            <Link to={`/books/edit/${book._id}`}>Modifier</Link>
            <br/>
            <Link to={`/books/detail/${book._id}`}>Détails</Link>
        </div>
    )
        
}

export default BookCard