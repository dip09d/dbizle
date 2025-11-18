"use client";
import React from 'react'
import MessageUserList from './MessageUserList';
import MessageBox from './MessageBox';
import { useSearchParams } from "next/navigation";
import useIsMobile from '@/hoocks/useIsMobile';

const MessageContainer = ({ userList }) => {
    const searchParams = useSearchParams();
    const con_id = searchParams.get("con_id");
    const u_id = searchParams.get("u_id");
    const isMobile = useIsMobile();

    if (isMobile === null) {
        return null;
    }

    return (
        <div className='section bg-light'>
            <div className='container-lg'>
                <div className='messages-container margin-top-0'>
                    <div className='messages-container-inner'>
                        {(!isMobile || (isMobile && !con_id && !u_id)) && (
                            <MessageUserList userList={userList} />
                        )}
                        <MessageBox userList={userList} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MessageContainer
