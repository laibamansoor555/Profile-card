import profilePic from "../assets/my pic.jpeg";

function Card() {
    function handleClick() {
        alert("Followed!");
    }

    return (
        <div className="card">
            <img src={profilePic} alt="Profile" className="card-img" />
            <p className="card-desc">
                I am a frontend developer in training. I love React and UI design.
            </p>
            <button onClick={handleClick} className="card-btn">
                Follow
            </button>

        </div>
    );
}
export default Card;