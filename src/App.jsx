import { useState } from "react";
import { Data } from "./utils/NestedComment";
import "./index.css";

const Reply = ({ reply, depth = 0 }) => {
  const [collapsed, setCollapsed] = useState(false);
  const hasReplies = reply.replies?.length > 0;

  return (
    <div className="reply-container">
      {depth > 0 && (
        <div
          onClick={() => hasReplies && setCollapsed(!collapsed)}
          className={`line ${hasReplies ? "clickable" : ""}`}
        />
      )}

      <div className="reply-content">
        <div className="reply-header">
          <img
            src={reply.author.avatar}
            alt={reply.author.name}
            className="avatar"
          />
          <div>
            <div className="author-name">{reply.author.name}</div>
            <div className="reply-text">{reply.text}</div>
          </div>
        </div>

        {hasReplies && !collapsed && (
          <div className="nested-replies">
            {reply.replies.map((nestedReply, index) => (
              <Reply key={index} reply={nestedReply} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const App = () => (
  <div className="app">
    <div className="main-comment">
      <img src={Data.author.avatar} alt={Data.author.name} className="avatar" />
      <div>
        <div className="author-name">{Data.author.name}</div>
        <div className="reply-text">{Data.text}</div>
      </div>
    </div>

    {Data.replies?.map((reply, index) => (
      <Reply key={index} reply={reply} />
    ))}
  </div>
);

export default App;
