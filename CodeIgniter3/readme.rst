###############################
CRUD REST API Backend (CI3)
###############################

This directory houses the PHP-based RESTful API for the application. It serves as the data provider for the React frontend, managing database persistence and file storage.

*******************
System Architecture
*******************

The backend is built on **CodeIgniter 3.1.x** and utilizes a custom REST controller architecture to handle JSON payloads and multipart/form-data for file uploads.

- **Primary Controller:** ``application/controllers/Api.php``
- **Database Model:** ``application/models/Examinee.php``
- **Storage Path:** ``application/public/uploads/`` (Ensure 775 or 777 permissions)

*******************
API Endpoints (v1)
*******************

The following endpoints are exposed for the React client:

+----------+----------------------------+---------------------------------------+
| Method   | Endpoint                   | Description                           |
+==========+============================+=======================================+
| GET      | /api/examinees             | Fetch all records                     |
+----------+----------------------------+---------------------------------------+
| POST     | /api/create_examinee       | Create record + upload file           |
+----------+----------------------------+---------------------------------------+
| PUT/POST | /api/update_examinee       | Update record details                 |
+----------+----------------------------+---------------------------------------+
| DELETE   | /api/delete/(:id)          | Remove record and associated file     |
+----------+----------------------------+---------------------------------------+

**************************
File Upload Configuration
**************************

The file upload logic is centralized in the ``Api`` controller.

- **Allowed Types:** gif, jpg, png, pdf, docx
- **Max Size:** 2048KB
- **Path:** All files are stored outside the public document root for security.

*******************
Server Requirements
*******************

- **PHP:** 7.4+ (Recommended) or 5.6+
- **MySQL:** 5.7+ / MariaDB 10.3+
- **Extensions:** ``php-mysqli``, ``php-json``, ``php-curl``

************
Installation
************

1. Install dependencies via Composer: ``composer install``.
2. Configure ``application/config/database.php`` using the variables defined in your root ``.env``.
3. Ensure ``.htaccess`` is configured to allow headers:
   ``Header set Access-Control-Allow-Origin "*"``

*********
Licensing
*********

This backend module is part of the Decoupled CRUD Project and is for internal/educational use.
