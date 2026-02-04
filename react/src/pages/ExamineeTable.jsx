import { useEffect, useState } from "react";
import api from "../api/api";
import ViewFilesModal from "../components/ViewFilesModal";

export default function ExamineeTable({onEdit}) {
    const [examinees, setExaminees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [activeUploader,  setActiveUploader] = useState(null);

    const handleUpload = async (e, uploader_id) => {
        e.preventDefault();

        const form = e.target;
        const fileInput = form.querySelector('input[type="file"]');

        if (!fileInput.files[0]) {
            setMessage('Please select a file first');
            return;
        }

        const uploadForm = new FormData();
        uploadForm.append('uploader_id', uploader_id);
        uploadForm.append('file', fileInput.files[0]);

        try {
            const response = await api.post('/upload', uploadForm, {
                headers: {
                    "Content-Type":"multipart/form-data"
                }
            });
            if(response.data.status) {
                setMessage(response.data.message);
                fileInput.value="";
            } 
        } catch(err) {
            const errMsg = err.response?.data?.message || "Server error";
            setMessage(errMsg);
        } 
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are u sure u want to delete the examinee record..?");

        if (!confirmDelete) return;

        try {
            const response = await api.delete(`/delete_examinee/${id}`);

            if (response.data.status) {
                setExaminees(prev => prev.filter(item => item.id !== id));
                setMessage(response.data.message);
            } else {
                setMessage('Delete failed!!');
            }
        } catch(error) {
            const errMsg = error.response?.data?.message || "Server error!!";
            setMessage(errMsg);
        }
    };

    useEffect(() => {
        api.get('/examinee')
            .then(res => {
                setExaminees(Array.isArray(res.data) ? res.data : []);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setError('Failed to load data'); // this is shown on UI
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) return <p>{error}</p>;

    return (
        <div className="table-container">
            <h2>Examinee List</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Roll_no</th>
                        <th>Email</th>
                        <th>Action</th>
                        <th>Upload Image</th>
                        <th>View Image</th>
                    </tr>
                </thead>

                <tbody>
                    {examinees.length > 0 ? (
                        examinees.map((item, index) =>  (
                            <tr key={index}>
                                <td>{item.id}.</td>
                                <td>{item.name}</td>
                                <td>{item.roll_no}</td>
                                <td>{item.email}</td>
                                <td>
                                    <button type="button" onClick={() => onEdit(item)}>Edit</button><br />
                                    <button type="button" onClick={() => handleDelete(item.id)}>Delete</button>
                                </td>
                                <td>
                                    <form id="uploadForm" onSubmit={(e) => {handleUpload(e, item.id)} }>
                                        <input type="file" name="file" required />
                                        <button type="submit">Upload</button>
                                    </form>
                                </td>
                                <td>
                                    <a href="#" onClick={(e) => {
                                        e.preventDefault();
                                        setActiveUploader(item.id);
                                        setShowModal(true);
                                    }}>View File</a>
                                </td>
                            </tr>
                        )
                    )) : (
                        <tr>
                            <td>No record found...</td>
                        </tr>
                    )}
                </tbody>   
            </table>
            {message && <p>{message}</p>}

            {showModal && (
                <ViewFilesModal uploaderId={activeUploader} onClose={() => setShowModal(false)}></ViewFilesModal>
            )}

        </div>
    );
}