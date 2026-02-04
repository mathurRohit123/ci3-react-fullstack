<?php

defined("BASEPATH") OR exit('No direct script access allowed');

use chriskacerguis\RestServer\RestController;

class Api extends RestController {
    // private $db;

    public function __construct() {
        parent::__construct();
        // $this->load->database();
        $this->load->model('Examinee');
    }

    public function index() {
        $this->load->view('upload_view');
    }

    public function examinee_get($id = 0) {
        $examinees = $this->Examinee->getRows($id);

        // response is in the form of a array for all but obj for single examinee
        if (!empty($examinees)) {
            $this->response($examinees, RestController::HTTP_OK);
        } else {
            // this response is also an object
            $this->response([
                'status' => FALSE,
                'message' => "No examinees were found"
            ], RestController::HTTP_NOT_FOUND);
        }
    }

    public function create_examinee_post() {
        $examineeData = array();
        $examineeData['name'] = $this->post('name');
        $examineeData['roll_no'] = $this->post('roll_no');
        $examineeData['email'] = $this->post('email');

        if (!empty($examineeData['name']) && !empty($examineeData['roll_no']) && !empty($examineeData['email'])) {
            $insert_id = $this->Examinee->insertExaminee($examineeData);

            // obj is returned
            if ($insert_id) {
                $this->response([
                    'status' => TRUE,
                    'message' => "Examinee inserted successfully"
                ], RestController::HTTP_OK);
            } else {
                $this->response([
                    'status' => FALSE,
                    'message' => "Failed to insert examinee"
                ], RestController::HTTP_BAD_REQUEST);
            }
        } else {
            $this->response([
                'status' => FALSE,
                'message' => "Provide complete information of the examinee"
            ], RestController::HTTP_BAD_REQUEST);
        }
    }
    
    public function update_examinee_put() {
        $examineeData = array();
        $id = $this->put('id');
        if ($this->put('name')) $examineeData['name'] = $this->put('name');
        if ($this->put('email')) $examineeData['email'] = $this->put('email');
        if ($this->put('roll_no')) $examineeData['roll_no'] = $this->put('roll_no');
        
        $updated_examinee = $this->Examinee->updateExaminee($id, $examineeData);

        if ($updated_examinee) {
            $this->response([
                'status' => TRUE,
                'message' => "Examinee updated successfully"
            ], RestController::HTTP_OK);
        } else {
            $this->response([
                'status' => FALSE,
                'message' => "Failed to update the examinee data"
            ], RestController::HTTP_BAD_REQUEST);
        }

    }

    public function delete_examinee_delete($id) {
        if ($id) {
            $delete = $this->Examinee->deleteExaminee($id); 

            if ($delete) {
                $this->response([
                    'status' => TRUE,
                    "message" => "Examinee deleted successfully"
                ], RestController::HTTP_OK);
            } else {
                $this->response([
                    "status" => FALSE,
                    'message' => "Failed to delete examinee"
                ], RestController::HTTP_BAD_REQUEST);
            }

        } else {
            $this->response([
                'status' => FALSE,
                "message" => "Provide id to perform deletion"
            ], RestController::HTTP_BAD_REQUEST);
        }
    }

    public function upload_post() {
        $uploader = $this->post('uploader_id');
        $id_array = $this->Examinee->draw_id_array();

        if (!in_array($uploader, $id_array)) {
            return $this->response([
                'status' => FALSE,
                'message' => "Invalid uploader ID"
            ], RestController::HTTP_BAD_REQUEST);
        }

        if (empty($_FILES['file']['name'])) {
            return $this->response([
                'status' => FALSE,
                "message" => "No file selected"
            ],RestController::HTTP_BAD_REQUEST);
        }

        $uploadDir = 'public/uploads/';
        $config['upload_path'] = FCPATH . $uploadDir;
        $config['allowed_types'] = "*";
        $config['encrypt_name'] = TRUE;
        
        $this->load->library('upload', $config);

        // first physical upload
        if (!$this->upload->do_upload('file')) {
            return $this->response([
                'status' => FALSE,
                'message' => $this->upload->display_errors("", "")
            ], RestController::HTTP_BAD_REQUEST);
        }

        $uploadData = $this->upload->data();
        $full_stored_path = $uploadData['full_path']; // use this for unlink

        $this->db->trans_begin();

            $insertData = [
                'uploader_id' => $uploader,
                'original_name' => $uploadData['client_name'],
                'stored_name' => $uploadData['file_name'],
                'file_path' => $uploadDir . $uploadData['file_name'],
                'file_size' => $uploadData['file_size'],
                'file_type' => $uploadData['file_type']
            ];

            $db_result = $this->Examinee->upload_file($insertData);

            if ($db_result === FALSE || $this->db->trans_status() === FALSE) {
                $this->db->trans_rollback();

                if (file_exists($full_stored_path)) {
                    unlink($full_stored_path);
                }

                return $this->response([
                    'status' => FALSE,
                    "message" => "Database error - Upload cancelled"
                ], RestController::HTTP_INTERNAL_SERVER_ERROR);
            }

        $this->db->trans_commit();

        return $this->response([
            'status' => TRUE,
            'message' => "File uploaded successfully",
        ], RestController::HTTP_OK);
    }

    public function view_file_get($uploader_id) {
        if (empty($uploader_id)) {
            return $this->response([
                'status' => FALSE,
                'message' => "Uploader ID required"
            ], RestController::HTTP_BAD_REQUEST);
        }

        $id_array = $this->Examinee->draw_id_array();
        if (!in_array($uploader_id, $id_array)) {
            log_message('error', "Id passed does not exist");
            return $this->response([
                'status' => FALSE,
                'message' => "Invalid uploader ID"
            ], RestController::HTTP_BAD_REQUEST);
        }

        $files = $this->Examinee->fetch_files($uploader_id);

        if (empty($files)) {
            return $this->response([
                'status' => TRUE,
                'message' => "No files uploaded",
                'data' => []
            ], RestController::HTTP_OK);
            log_message('all', "No file was uploaded by user");
        }

        // $files array mein we added a new element with key 'file_url': value 
        foreach($files as &$file) {
            $file['file_url'] = base_url($file['file_path']);
        }
        unset($file);

        return $this->response([
            'status' => TRUE,
            'message' => "Uploaded files are these",
            'data' => $files
        ], RestController::HTTP_OK);
    }
}
