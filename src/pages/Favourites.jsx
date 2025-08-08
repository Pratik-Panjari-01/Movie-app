import React from 'react'
import '../css/Favourites.css'
import { useMovieContext } from '../context/MovieContext'
import MovieCart from '../components/MovieCart'
const Favourites = () => {
  const {favourites} = useMovieContext();

  if(favourites)
  {
    return (
      <div className='favourites'>
          <h2>Your Favourites</h2>
    <div className="movies-grid">
          {favourites.map((movie) => (
            <MovieCart movie={movie} key={movie.id} />
          ))}
        </div>
          </div>
          )
  }
  return (
    <div className='favourites-empty'>
      <h2>No Favourite Movies Yet</h2>
      <p>Start adding movies to your favourites and they will appear here</p>      
    </div>
  )
}

export default Favourites
