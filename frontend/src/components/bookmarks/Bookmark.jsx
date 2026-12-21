export default function Bookmark(){
  const [link, setLink] = useState("");
  const [name, setName] = useState("");

  return (
    <>
      <a href={link} target="_blank" rel="noopener noreferrer">
        {{name}}
      </a>
    </>
  )
}