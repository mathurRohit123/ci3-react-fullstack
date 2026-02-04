-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Feb 03, 2026 at 11:07 AM
-- Server version: 8.0.39
-- PHP Version: 7.4.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ci4db`
--
CREATE DATABASE IF NOT EXISTS `ci4db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `ci4db`;

-- --------------------------------------------------------

--
-- Table structure for table `attachments`
--

DROP TABLE IF EXISTS `attachments`;
CREATE TABLE `attachments` (
  `a_id` int NOT NULL,
  `uploader_id` int NOT NULL,
  `original_name` varchar(255) NOT NULL,
  `stored_name` varchar(255) NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `file_size` int DEFAULT NULL,
  `file_type` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `attachments`
--

INSERT INTO `attachments` (`a_id`, `uploader_id`, `original_name`, `stored_name`, `file_path`, `file_size`, `file_type`, `created_at`) VALUES
(1, 9, 'Screenshot_20-1-2026_162029_localhost.jpeg', '52aefaea4f780f1d58395dffd913a787.jpeg', 'public/uploads/52aefaea4f780f1d58395dffd913a787.jpeg', 11, 'image/jpeg', '2026-01-30 09:07:00'),
(2, 10, 'UV 3sem exam form.pdf', 'b8da2c8d27ae5b9110244ab73c001294.pdf', 'public/uploads/b8da2c8d27ae5b9110244ab73c001294.pdf', 192, 'application/pdf', '2026-01-30 09:10:51'),
(3, 18, 'simran sign.jpg', 'cd16cdd34c0866e9c1d7109f688ddf25.jpg', 'public/uploads/cd16cdd34c0866e9c1d7109f688ddf25.jpg', 8, 'image/jpeg', '2026-01-30 12:24:43'),
(4, 4, 'WhatsApp Image 2024-11-06 at 11.23.52 PM (1).jpeg', '93207ffb4bf9942bbd3a424c1ad3a06d.jpeg', 'public/uploads/93207ffb4bf9942bbd3a424c1ad3a06d.jpeg', 61, 'image/jpeg', '2026-02-02 09:18:42'),
(5, 5, 'Lefthand Thumb Impression.jpeg', '82ba8f7abe2f94ed7a4169a7476e3c20.jpeg', 'public/uploads/82ba8f7abe2f94ed7a4169a7476e3c20.jpeg', 86, 'image/jpeg', '2026-02-02 12:16:48'),
(6, 9, 'Combined left thumbs.jpeg', 'c6d744fc9f87bb6b70a9072dfa304a32.jpeg', 'public/uploads/c6d744fc9f87bb6b70a9072dfa304a32.jpeg', 78, 'image/jpeg', '2026-02-02 12:17:40');

-- --------------------------------------------------------

--
-- Table structure for table `examinees`
--

DROP TABLE IF EXISTS `examinees`;
CREATE TABLE `examinees` (
  `id` int NOT NULL,
  `name` varchar(50) NOT NULL,
  `roll_no` int NOT NULL,
  `email` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `examinees`
--

INSERT INTO `examinees` (`id`, `name`, `roll_no`, `email`) VALUES
(4, 'fourthCandidate', 7894, '4thcandidate@gmail.com'),
(5, 'mahajan Tushar', 5623, 'TusharMahajan@gmail.com'),
(9, 'Anil Kapoor', 1213, 'anil@gmail.com'),
(10, 'new employee', 101, 'employee@php.com'),
(18, 'Laravel wala', 523, 'php@mpsedc.in'),
(19, '.NET wala', 6060, 'angular@php.net'),
(20, 'primary for covid', 5023, 'L1userByNodalOne@nic.in');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `attachments`
--
ALTER TABLE `attachments`
  ADD PRIMARY KEY (`a_id`);

--
-- Indexes for table `examinees`
--
ALTER TABLE `examinees`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `roll_no` (`roll_no`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `attachments`
--
ALTER TABLE `attachments`
  MODIFY `a_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `examinees`
--
ALTER TABLE `examinees`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
