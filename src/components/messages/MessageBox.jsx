"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { callApi } from "@/utils/callApi";
import Pusher from "pusher-js";
import { default_profile_image } from "@/constants";
import Link from "next/link";
import NoChatSelectedSection from "./NoChatSelectedSection";

const MessageBox = ({ userList }) => {
    const searchParams = useSearchParams();
    const con_id = searchParams.get("con_id");
    const u_id = searchParams.get("u_id");
    const [messageText, setMessageText] = useState("");

    const [messageData, setMessageData] = useState([]);
    const [loading, setLoading] = useState(false);

    const getMsgList = useCallback(async () => {
        if (!con_id) return;

        try {
            setLoading(true);

            const res = await callApi({
                api: `/get_message_list`,
                method: "GET",
                data: {
                    member_id: 1,
                    chatroom: `channel_room_${con_id}`,
                },
            });

            if (res?.status === 1) {
                console.log("res", res);
                const sortedMsg =
                    res?.data?.all_mesages?.sort(
                        (a, b) =>
                            new Date(a.sending_date) - new Date(b.sending_date)
                    ) || [];

                setMessageData(sortedMsg);
            }
        } catch (error) {
            console.error(error?.message || "Something went wrong");
        } finally {
            setLoading(false); // stop loader
        }
    }, [con_id]);

    useEffect(() => {
        if (con_id) {
            getMsgList();
        }
        const pusher = new Pusher("6b115f50ef11e5303ceb", {
            cluster: "ap2",
        });

        const channel = pusher?.subscribe?.(`channel_room_${con_id}`);

        channel?.bind?.("post_message", (newMessage) => {
            const formattedMessage = {
                message_id: newMessage?.message_id || "",
                message: newMessage?.message || "",
                is_file: newMessage?.attachment || null,
                sender_id: newMessage?.senderid || "",
                sending_date: newMessage?.created_datetime || "",
                is_read: "0",
                sender_profile: {
                    member_name: newMessage?.sender_profile?.name || "",
                    member_email: newMessage?.sender_profile?.email || "",
                    logo: newMessage?.sender_profile?.avatar || "",
                },
                type: newMessage?.type || "TEXT",
            };

            setMessageData((prev) => [...prev, formattedMessage]);
            scrollToBottom();
        });

        return () => {
            pusher?.unsubscribe?.(`channel_room_${con_id}`);
            pusher?.disconnect?.();
        };
    }, [con_id, u_id, getMsgList]);

    const scrollToBottom = () => {
        setTimeout(() => {
            const scrollEl = messagesEndRef.current;
            scrollEl?.scroll({
                top: scrollEl?.scrollHeight,
                behavior: "smooth",
            });
        }, 500);
    };

    const handleAttachmentChange = (event) => {
        const file = event?.target?.files?.[0];
        uploadFile(file);
    };

    const uploadFile = async (file) => {
        try {
            const formData = new FormData();
            formData?.append("fileinput", file);

            const response = await callApi?.({
                api: "/uploadattachment?from=message",
                method: "POST",
                data: formData,
            });
            if (response?.status === 1) {
                sendMessage?.(response?.upload_response);
            }
        } catch (error) {
            console.error("Error uploading file:", error);
        }
    };

    const sendMessage = async (attached) => {
        const messageType = attached ? "ATTACHMENT" : "TEXT";

        const data = {};
        data.channel_id = `channel_room_${con_id}`;
        data.senderid = 1;
        data.type = messageType;

        if (messageType === "TEXT") {
            data.message = messageText;
        } else if (messageType === "ATTACHMENT") {
            data.message = JSON.stringify(attached);
        }

        try {
            const response = await callApi?.({
                api: `/sendmessage`,
                method: "POST",
                data: data,
            });

            if (response?.status === 1) {
                setMessageText?.("");
            }
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    const otherUserData = userList?.find(usr => usr.conversation_id == con_id);
    const filteredUser = otherUserData?.users?.find(u => u?.member_id == u_id);

    if(!con_id && !u_id) {
        return <NoChatSelectedSection />
    }


    return (
        <div className="message-content">

            <div className="messages-headline show_details_room">
                <Link href="/messages" className="back-message me-2 d-md-none">
                    <i className="ri-arrow-left-line fs-3"></i>
                </Link>

                <img
                    src={filteredUser?.logo || default_profile_image}
                    alt=""
                    height="48"
                    className="adsimage"
                />

                <div className="ads-body">
                    <h5 className="mb-1">{filteredUser?.member_name}</h5>
                    <p className="project-title">{otherUserData?.project_title}</p>
                </div>

                <Link
                    href={`/item/${otherUserData?.project_url}`}
                    target="_blank"
                    className="btn btn-outline-primary viewads d-none d-md-inline-block"
                >
                    View Ads
                </Link>
            </div>

            <div
                className="message-content-inner"
                id="load_conversation"
                style={{ maxHeight: "500px", overflow: "auto", outline: "none" }}
                tabIndex={1}
            >
                {loading && (
                    <div className="text-center py-5">
                        <svg
                            className="MYspinner"
                            width="50px"
                            height="50px"
                            viewBox="0 0 66 66"
                        >
                            <circle
                                className="path"
                                fill="none"
                                strokeWidth="6"
                                strokeLinecap="round"
                                cx="33"
                                cy="33"
                                r="30"
                            ></circle>
                        </svg>
                    </div>
                )}

                {!loading &&
                    messageData?.map((msg) => (
                        <div
                            key={msg.message_id}
                            className={`message-bubble ${msg.sender_id == 1 ? "me" : "other"
                                } message_${msg.message_id}`}
                        >
                            <div className="message-bubble-inner">
                                <div className="message-avatar">
                                    <img
                                        src={msg.sender_profile?.logo}
                                        alt="profile"
                                    />
                                </div>

                                <div className="message-text">
                                    <p>{msg.message}</p>

                                    <small>
                                        {msg.sending_date}{" "}
                                        <i className="icon-feather-check"></i>
                                    </small>
                                </div>
                            </div>

                            <div className="clearfix"></div>
                        </div>
                    ))}
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(e.target);
                }}
            >
                <div className="message-reply show_details_room">
                    <textarea
                        className="form-control"
                        rows="1"
                        placeholder="Your Message"
                        name="message_text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                    ></textarea>

                    <span className="btn btn-file">
                        <i className="icon-material-outline-attach-file"></i>
                        <input type="file" name="attachment" onChange={handleAttachmentChange} />
                    </span>

                    <button type="submit" className="btn btn-primary sendbtn" onClick={() => sendMessage()}>
                        <i className="ri-send-plane-fill"></i>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MessageBox;
