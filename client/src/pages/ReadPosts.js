import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { supabase } from '../client';

const ReadPosts = (props) => {

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            console.log('fetchPosts called');
            const { data, error } = await supabase
                .from('Posts')
                .select()
                .order('created_at', { ascending: true });
            if (error) {
                console.error('Error fetching posts:', error);
            } else {
                console.log('Posts fetched successfully:', data);
                setPosts(data);
            }
        }
        fetchPosts();
    }, [props]);
    
    return (
        <div className="ReadPosts">
            {
                posts && posts.length > 0 ?
                posts.map((post, index) => 
                   <Card key={post.id} id={post.id} title={post.title} author={post.author} description={post.description}/>
                ) : <h2>{'No Challenges Yet 😞'}</h2>
            }
        </div>  
    )
}

export default ReadPosts;