import Swal from "sweetalert2";

function Button(){
    function followClick(){
          Swal.fire({
    title: "Followed!",
    text: "You just followed this profile",
    icon: "success",
    confirmButtonText: "OK"
  });
}
return(
    <button onClick={followClick} className="card-btn">
        Follow
    </button>
)}
export default Button;