import { useState } from "react";
import "./style.css";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button onClick={() => setLiked(!liked)} className="like-btn">
      {liked ? "❤️" : "🤍"}
    </button>
  );
}

export default LikeButton;