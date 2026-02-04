<?php

defined("BASEPATH") OR exit('No direct script access allowed');

class Examinee extends CI_Model {

    public function __construct() {
        parent::__construct();
        $this->load->database();
    }

    public function getRows($id = '') {
        if (!empty($id)) {
            $query = $this->db->get_where('examinees', array('id' => $id));
            return $query->row_array();
        } else {
            $query = $this->db->get('examinees');
            return $query->result_array();
        }
    }

    public function draw_id_array(){
        $query = $this->db->select('id')->from('examinees')->get();
        $result = $query->result_array();
        $ids_array = array_column($result, 'id');
        return $ids_array;
    }

    public function insertExaminee($data) {
        
        $insert = $this->db->insert('examinees', $data);
        if ($insert) {
            return $this->db->insert_id();
        } else {
            return false;
        }
    }

    public function updateExaminee($id, $data) {
        if(!empty($data) && !empty($id)) {
            $update = $this->db->update('examinees', $data, array("id" => $id));
            return $update ? TRUE : FALSE;
        } else {
            return FALSE;
        }
    }

    public function deleteExaminee($id) {
        $delete = $this->db->delete('examinees', array('id' => $id));

        return $delete ? TRUE : FALSE;
    }

    public function upload_file($data) {
        $insert_id = $this->db->insert('attachments', $data);
        if ($insert_id) {
            return $this->db->insert_id();
        } else {
            return false;
        }
    }

    // function to fetch file data based on uploader id
    public function fetch_files($uploader_id) {
        return $this->db->where('uploader_id', $uploader_id)
                        ->order_by('created_at', "DESC")
                        ->get('attachments')
                        ->result_array();
    }

}