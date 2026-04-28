import abby from "../assets/abby.png";

function Home() {
  return (
    <div className="home">
      <h1>Hi, I'm Abby</h1>
      <p>Welcome to my portfolio!</p>

      <img src={abby} alt="Abby" width="200" />
    </div>
  );
}

export default Home;
