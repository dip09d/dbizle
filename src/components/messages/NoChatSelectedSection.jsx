"use client";
import React from 'react'

const NoChatSelectedSection = () => {
    return (
        <div className="message-content">
            <div
                className="messages-headline show_details_room"
                style={{ display: "none" }}
            >
                <a href="https://beta.dbizle.com/message" className="back-message me-2 d-md-none">
                    <i className="ri-arrow-left-line fs-3"></i>
                </a>

                <img
                    src="https://beta.dbizle.com/themes/default/assets/images/default/noimage.jpg"
                    alt=""
                    height="48"
                    className="adsimage"
                />

                <div className="ads-body">
                    <h5 className="mb-1"></h5>
                    <p className="project-title"></p>
                </div>

                <a
                    href="javascript:void(0)"
                    target="_blank"
                    className="btn btn-outline-primary viewads d-none d-md-inline-block"
                >
                    View Ads
                </a>
            </div>

            {/* Message Content Inner */}
            <div
                className="message-content-inner"
                id="load_conversation"
                style={{ maxHeight: "500px" }}
            >
                <div className="d-flex align-items-center justify-content-center text-center h-100">
                    <div>
                        <p>
                            <img
                                src="https://beta.dbizle.com/themes/default/assets/images/3114553.png"
                                alt="Chat"
                                height="64"
                                width="64"
                            />
                        </p>
                        <p>
                            <i className="ri-chat-1-line"></i> Select a chat to view conversation
                        </p>
                    </div>
                </div>
            </div>

            {/* Reply Area */}
            <form
                method="post"
                name="sendmessage"
                id="sendmessage"
                action=""
                onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(e.target);
                }}
            >
                <div className="message-reply show_details_room" style={{ display: "none" }}>
                    <input type="hidden" name="room_id" id="room_id" value="" />

                    <textarea
                        className="form-control"
                        cols="1"
                        rows="1"
                        placeholder="Your Message"
                        id="message_text"
                        name="message_text"
                    ></textarea>

                    <span className="btn btn-file">
                        <i className="icon-material-outline-attach-file"></i>
                        <input type="file" name="attachment" id="file_chooser" />
                    </span>

                    <div className="error-msg2"></div>

                    <button
                        type="submit"
                        className="btn btn-primary sendbtn"
                        title="Send"
                    >
                        <i className="ri-send-plane-fill"></i>
                    </button>
                </div>
            </form>
        </div>

    )
}

export default NoChatSelectedSection
