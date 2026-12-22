import { useEffect, useState } from "react"

// create your App component here
export default function App() {
  const [image, setImage] = useState('')
  const [loading, setLoading] = useState(true)

  function fetchImage() {
    setLoading(true)

    fetch('https://dog.ceo/api/breeds/image/random')
      .then((response) => {
        if (!response.ok) {
          throw new Error("Sorry, could not fetch a dog image")
        }
        return response.json()
      })
      .then((data) => {
        setImage(data.message)
        setLoading(false)
      })
      .catch((error) => {
        console.error(error)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchImage()
  }, [])

  return (
    <>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <img src={image} alt="A random dog" />
      )}
      <button onClick={fetchImage}>Get a New Image</button>
    </>
  )
}

