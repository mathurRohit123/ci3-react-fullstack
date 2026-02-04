import { useEffect, useState } from "react";
import Modal from "./Modal";
import api from "../api/api";

export default function ViewFilesModal({ uploaderId, onClose }) {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        api.get(`/view_file/${uploaderId}`)
            .then(res => {
                setFiles(res.data.data || []);
                if(res.data.data?.length === 0) {
                    setMessage("please upload a file to view");
                }
                setLoading(false);
            }) 
            .catch(() => {
                setMessage("Failed to load files");
                setLoading(false);
            });
    }, [uploaderId]);

    return (
        <Modal onClose={onClose}>
            <h3>Uploaded files</h3>
            {loading && <p>Loading...</p>}

            {!loading && files.length > 0 && (
                <table width="100%">
                    <thead>
                        <tr>
                            <th>Original Name</th>
                            <th>View</th>
                        </tr>
                    </thead>
                    <tbody>
                        {files.map(file => (
                            <tr key={file.a_id}>
                                <td>{file.original_name}</td>
                                <td>
                                    <a href={file.file_url} target="_blank" rel="noopener noreferrer">Open</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {!loading && message && <p>{message}</p>}

        </Modal>
    );
}