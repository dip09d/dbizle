"use client";
import React, { useState, useEffect } from 'react';
import { default_profile_image } from '@/constants';
import Link from 'next/link';

const MessageUserList = ({ userList }) => {
    const [allUsers, setAllUsers] = useState(userList);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (!searchTerm) {
            setAllUsers(userList);
        } else {
            const filteredUsers = userList.filter(user => {
                const userDetails = user?.users?.find(usr => usr.member_id === user?.chatwith);
                return userDetails?.member_name.toLowerCase().includes(searchTerm.toLowerCase())
                    || user?.project_title.toLowerCase().includes(searchTerm.toLowerCase());
            });
            setAllUsers(filteredUsers);
        }
    }, [searchTerm, userList]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div className='messages-inbox' style={{ display: "block" }}>
            <div className='messages-headline'>
                <div className="input-with-icon">
                    <input
                        id="autocomplete-input"
                        type="text"
                        className="form-control"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                    <i className="ri-user-search-line"></i>
                </div>
            </div>

            <ul tabIndex={1} style={{ overflow: "auto", outline: "none" }}>
                {allUsers?.length > 0 ? allUsers.map((user, i) => {
                    const userDetails = user?.users?.find(usr => usr.member_id === user?.chatwith);
                    return (
                        <li className={`room_${user?.conversation_id}`} key={i}>
                            <Link
                                href={`/messages?con_id=${user?.conversation_id}&u_id=${user?.chatwith}`} 
                                className="chatroom_group"
                            >
                                <div className="message-avatar">
                                    <i className="status-icon status-offline"></i>
                                    <img
                                        src={userDetails?.logo || default_profile_image}
                                        alt=""
                                    />
                                </div>

                                <div className="message-by">
                                    <div className="message-by-headline">
                                        <h6>{userDetails?.member_name}</h6>
                                        <span className="count" style={{ display: "none" }}>
                                            0
                                        </span>
                                    </div>
                                    <p>{user?.project_title}</p>
                                </div>
                            </Link>
                        </li>
                    )
                }) : (
                    <li className="text-center text-muted">No users found</li>
                )}
            </ul>
        </div>
    );
};

export default MessageUserList;
