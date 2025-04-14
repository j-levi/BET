import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './EditPost.css'
import { supabase } from '../client'

const EditPost = ({ data }) => {

    const { id } = useParams();
    const [post, setPost] = useState({ id: null, title: "", author: "", description: "" });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setPost(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    // UPDATE post
    const updatePost = async (event) => {
        event.preventDefault();
        console.log('updatePost called for id:', id, 'with data:', post);
    
        const { data: updateData, error } = await supabase
            .from('Posts')
            .update({ title: post.title, author: post.author, description: post.description })
            .eq('id', id);
    
        if (error) {
            console.error('Update error:', error);
        } else {
            console.log('Update success:', updateData);
        }
    
        window.location = "/";
    }

    // DELETE post
    const deletePost = async (event) => {
        event.preventDefault();
        console.log('deletePost called for id:', id);
    
        const { data: deleteData, error } = await supabase
            .from('Posts')
            .delete()
            .eq('id', id);
    
        if (error) {
            console.error('Delete error:', error);
        } else {
            console.log('Delete success:', deleteData);
        }
    
        window.location = "http://localhost:3000/";
    }

    return (
        <div>
            <form>
                <label htmlFor="title">Title</label> <br />
                <input type="text" id="title" name="title" value={post.title} onChange={handleChange} /><br />
                <br/>

                <label htmlFor="author">Author</label><br />
                <input type="text" id="author" name="author" value={post.author} onChange={handleChange} /><br />
                <br/>

                <label htmlFor="description">Description</label><br />
                <textarea rows="5" cols="50" id="description" name="description" value={post.description} onChange={handleChange}>
                </textarea>
                <br/>
                <input type="submit" value="Submit" onClick={updatePost} />
                <button className="deleteButton" onClick={deletePost}>Delete</button>
            </form>
        </div>
    )
}

export default EditPost