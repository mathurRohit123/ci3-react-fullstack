import { useEffect, useState } from 'react';
import api from '../api/api';

export default function Form({ selectedExaminee, setActiveView }) {

    const isEditMode = Boolean(selectedExaminee);

    const [formData, setFormData] = useState({ name: "", roll_no: "", email: "" });
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (selectedExaminee) {
            setFormData({
                name: selectedExaminee.name,
                roll_no: selectedExaminee.roll_no,
                email: selectedExaminee.email
            });
        }
    }, [selectedExaminee])

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name] : e.target.value});
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(isEditMode ? "Updating" : 'Saving...');
            
        try {
            let response;

            if (isEditMode) {
                response = await api.put('/update_examinee', {
                    id: selectedExaminee.id,
                    ...formData
                });
            } else {
                
                // convert JSON state to URL-encoded string
                const params = new URLSearchParams();
                params.append('name', formData.name);
                params.append('roll_no', formData.roll_no);
                params.append('email', formData.email);

                response = await api.post('/create_examinee', params, {
                    headers: {
                        "Content-Type" : "application/x-www-form-urlencoded"
                    }
                });
            }

            setMessage(response.data.message);
            setFormData({name: "", roll_no: "", email: ""});

            if (isEditMode) { setActiveView('table'); }
        } catch (error) {
            const errorMsg = error.response?.data?.message || "Server Error!!";
            setMessage(`Error: ${errorMsg}`);            
        }
    };

    return(
        <div className='form-container'>
            
            <h3>{selectedExaminee ? "Update examinee details" : "Add new examinee"}</h3>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name : </label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange}/><br />

                <label htmlFor="roll_no">Roll number : </label>
                <input type="text" name="roll_no" id="roll_no" value={formData.roll_no} onChange={handleChange}/><br />

                <label htmlFor="email">Email : </label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange}/><br />

                <button type="submit">{isEditMode ? "Update" : "Submit"}</button><br />
                <button type="button" onClick={() => setFormData({name: "", roll_no:"", email:""})}>Clear</button>
            </form>

            {message && <p>{message}</p>}

        </div>
    );
}