import profilePic from "../assets/my pic.jpeg";
import Button from "./Button";

function Card() {
    return (
        <div className="card">
            <img src={profilePic} alt="Profile" className="card-img" />
            <p className="card-desc">
                I am a frontend developer in training. I love React and UI design.
            </p>
           <Button/>

        </div>
    );
}
export default Card;