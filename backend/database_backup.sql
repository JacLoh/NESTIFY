-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: real_estate
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'admin@gmail.com');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `blog_bookmarks`
--

DROP TABLE IF EXISTS `blog_bookmarks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `blog_bookmarks` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `blog_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `blog_id` (`blog_id`),
  CONSTRAINT `blog_bookmarks_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `blog_bookmarks_ibfk_2` FOREIGN KEY (`blog_id`) REFERENCES `blogs` (`blog_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `blog_bookmarks`
--

LOCK TABLES `blog_bookmarks` WRITE;
/*!40000 ALTER TABLE `blog_bookmarks` DISABLE KEYS */;
/*!40000 ALTER TABLE `blog_bookmarks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `blogs`
--

DROP TABLE IF EXISTS `blogs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `blogs` (
  `blog_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `type` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`blog_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `blogs`
--

LOCK TABLES `blogs` WRITE;
/*!40000 ALTER TABLE `blogs` DISABLE KEYS */;
/*!40000 ALTER TABLE `blogs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookmarks`
--

DROP TABLE IF EXISTS `bookmarks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookmarks` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `property_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_property` (`user_id`,`property_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_property_id` (`property_id`),
  CONSTRAINT `bookmarks_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `bookmarks_ibfk_2` FOREIGN KEY (`property_id`) REFERENCES `properties` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookmarks`
--

LOCK TABLES `bookmarks` WRITE;
/*!40000 ALTER TABLE `bookmarks` DISABLE KEYS */;
/*!40000 ALTER TABLE `bookmarks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `properties`
--

DROP TABLE IF EXISTS `properties`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `properties` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `location` varchar(255) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `description` text,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `type` varchar(255) NOT NULL,
  `latitude` double NOT NULL,
  `longitude` double NOT NULL,
  `agent_contact` bigint NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=39 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `properties`
--

LOCK TABLES `properties` WRITE;
/*!40000 ALTER TABLE `properties` DISABLE KEYS */;
INSERT INTO `properties` VALUES (6,'406 Sembawang Dr','Sembawang',519000.00,'(3-room HDB flat, 926-969 sqft, recent transactions between $320,000 - $519,000)','https://img.tepcdn.com/img-v2/l/m-h_266,w_400,g_cm/5772618/87372849/6c03e367-0542-4b83-9add-b51e6937c29d.jpg','2025-04-07 20:54:45','HDB',1.4481,103.8185,0),(7,'6 Everton Park','Central',990000.00,'(4-room HDB flat, 1,485 sqft, recent transaction between $948,000 - $1,038,000)','https://sg1-cdn.pgimgs.com/listing/25544481/UPHO.153960983.V800/6-Everton-Park-Chinatown-Tanjong-Pagar-Singapore.jpg','2025-04-07 20:56:16','HDB',1.277,103.8393,0),(8,'126 Aljunied Road','Geylang',610000.00,'(3-room HDB flats, 1,302 sqft, recent transactions between $590,000 - $783,000)','https://sg1-cdn.pgimgs.com/listing/25455480/UPHO.152866856.V800/126-Aljunied-Road-Eunos-Geylang-Paya-Lebar-Singapore.jpg','2025-04-07 20:56:16','HDB',1.3223,103.8815,0),(9,'75 Whampoa Drive','Kallang/Whampoa',390000.00,'(3-room HDB flats, 902 sqft, recent transactions between $340,000 - $443,000)','https://sg1-cdn.pgimgs.com/listing/25566017/UPHO.154234405.V800/75-Whampoa-Drive-Balestier-Toa-Payoh-Singapore.jpg','2025-04-07 20:56:16','HDB',1.321,103.857,0),(10,'44 Marine Crescent','Marine Parade',965000.00,'(3-room HDB flat, 1,289 sqft, recent transaction between $940,000 - $1,043,000)','https://sg1-cdn.pgimgs.com/listing/25474630/UPHO.153182350.V800/44-Marine-Crescent-East-Coast-Marine-Parade-Singapore.jpg','2025-04-07 20:56:16','HDB',1.303,103.915,0),(11,'181 Stirling Road','Queenstown',1065000.00,'(4-room condominium, 1,209 sqft, recent transaction between $945,000 - $1,143,000)','https://sg1-cdn.pgimgs.com/listing/25513113/UPHO.153578367.V800/181-Stirling-Road-Alexandra-Commonwealth-Singapore.jpg','2025-04-07 20:56:16','HDB',1.294,103.802,0),(12,'80 Lorong 4 Toa Payoh','Toa Payoh',685000.00,'(3-room HDB flats, 1,281 sqft, recent transactions between $660,000 - $970,000)','https://s3.ap-southeast-1.amazonaws.com/propnex-xserver-img/pnimgs/listing/1985/2412/589885/1733124426image754817225.87343.jpg','2025-04-07 20:56:16','HDB',1.334,103.85,0),(13,'343 Yishun Avenue 11','Yishun',451000.00,'(3-room HDB flats, 1,163 sqft, recent transactions between $361,000 - $610,000)','https://sg1-cdn.pgimgs.com/listing/25559762/UPHO.154153637.V800/343-Yishun-Avenue-11-Sembawang-Yishun-Singapore.jpg','2025-04-07 20:56:16','HDB',1.432,103.846,0),(14,'139 Tampines Street 11','Tampines',632000.00,'(5-room HDB flats, 1,243 sqft, recent transactions between $511,000 - $730,000)','https://sg1-cdn.pgimgs.com/listing/25558871/UPHO.154142422.V800/Tampines-Street-11-Pasir-Ris-Tampines-Singapore.jpg','2025-04-07 20:56:16','HDB',1.345,103.944,0),(15,'304 Clementi Avenue 4','Clementi',448000.00,'(2-room HDB flat, 721 sqft, recent transactions between $416,000 - $530,000)','https://sg1-cdn.pgimgs.com/listing/25566283/UPHO.154238416.V800/304-Clementi-Avenue-4-Buona-Vista-West-Coast-Clementi-New-Town-Singapore.jpg','2025-04-07 20:56:16','HDB',1.317,103.765,0),(16,'135 Bishan Street 12','Bishan',790000.00,'(4-room HDB flats, 1,102 sqft, recent transactions between $640,000 - $943,000)','https://sg1-cdn.pgimgs.com/listing/25422052/UPHO.152506181.V800/135-Bishan-Street-12-Ang-Mo-Kio-Bishan-Thomson-Singapore.jpg','2025-04-07 20:56:16','HDB',1.35,103.847,0),(17,'305 Shunfu Road','Bishan',651000.00,'(3-room HDB flats, 963 sqft, recent transactions between $561,000 - $710,000)','https://img.tepcdn.com/img-v2/l/m-h_266,w_400,g_cm/5783000/87457715/66aae789-b9f7-4f7f-8f91-6967cb2d17ab.jpg','2025-04-07 20:56:16','HDB',1.351,103.835,0),(18,'220 Serangoon Avenue 4','Serangoon',950000.00,'(4-room HDB flat, 1,355 sqft, recent transaction between $918,000 - $1,020,000)','https://img.tepcdn.com/img-v2/l/m-h_266,w_400,g_cm/5764188/87299732/6f5cb670-496d-4739-ab23-f1f1ecd0d959.jpg','2025-04-07 20:56:16','HDB',1.357,103.868,0),(19,'512 Woodlands Drive 14','Woodlands',730000.00,'(3-room HDB flat, 966-999 sqft, recent transactions between $670,000 - $730,000)','https://sg1-cdn.pgimgs.com/listing/25495677/UPHO.153352001.V800/512-Woodlands-Drive-14-Admiralty-Woodlands-Singapore.jpg','2025-04-07 21:08:14','HDB',1.4346,103.7915,0),(20,'644 Yishun Street 61','Yishun',600000.00,'(4-room HDB flat, 921-959 sqft, recent transactions between $570,000 - $660,000)','https://sg1-cdn.pgimgs.com/listing/25297653/UPHO.150950619.V800/644-Yishun-Street-61-Sembawang-Yishun-Singapore.jpg','2025-04-07 21:11:57','HDB',1.4195,103.8366,0),(21,'420 Ang Mo Kio Ave 10','Ang Mo Kio',590000.00,'(4-room HDB flat, 921-959 sqft, recent transactions between $570,000 - $660,000)','https://sg1-cdn.pgimgs.com/listing/25006399/UPHO.147462434.R400X300/415-Ang-Mo-Kio-Avenue-10-Ang-Mo-Kio-Bishan-Thomson-Singapore.jpg','2025-04-07 21:13:13','HDB',1.3691,103.8561,0),(22,'851 Hougang Central','Hougang',1005000.00,'(5-room HDB flat, 1518 sqft, recent transactions between $715,000 - $1,005,000)','https://leinterioraffairs.com/wp-content/uploads/2023/08/LIA-1-1-scaled.jpg','2025-04-07 21:14:42','HDB',1.3726,103.893,0),(23,'195B Punggol Rd','Punggol',630000.00,'(3-room HDB flat, 969 sqft, recent transactions between $356,000 - $630,000)','https://d1hy6t2xeg0mdl.cloudfront.net/image/11324/46b53410ec/720-width','2025-04-07 21:15:32','HDB',1.4039,103.9021,0),(24,'325B Sengkang East Way','Sengkang',730000.00,'(4-room HDB flat, 969 sqft, recent transactions between $476,000 - 780,000)','https://homeseller.sg/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-18-at-11.52.09-PM.jpeg','2025-04-07 21:16:26','HDB',1.3917,103.8955,0),(25,'301 Serangoon Ave 2','Serangoon',668000.00,'(3-room HDB flat, 1001-1033 sqft, recent transactions between $440,000 - $668,000)','https://img.tepcdn.com/img-v2/l/m-h_266,w_400,g_cm/5799457/87581592/dd8f8b63-255b-4c7b-8df5-18f5d128d23b.jpg','2025-04-07 21:17:18','HDB',1.3511,103.87,0),(26,'84 Bedok North Street 4','Bedok',430000.00,'(3-room HDB flat, 958 sqft, recent transactions between $365,000 - $430,000)','https://sg1-cdn.pgimgs.com/listing/25063369/UPHO.148101844.V800/84-Bedok-North-Street-4-Bedok-Upper-East-Coast-Singapore.jpg','2025-04-07 21:18:03','HDB',1.3333,103.9388,0),(27,'530 Pasir Ris Dr 1','Pasir Ris',950000.00,'(4-room HDB flat, 1130 sqft, recent transactions between $865,000 - $990,000)','https://sg1-cdn.pgimgs.com/listing/25446667/UPHO.152762927.V800/530D-Pasir-Ris-Drive-1-Pasir-Ris-Tampines-Singapore.jpg','2025-04-07 21:19:33','HDB',1.373,103.9496,0),(28,'851 Tampines Street 83','Tampines',605000.00,'(3-room HDB flat, 1130 sqft, recent transactions between $415,000 - $605,000)','https://plb-integrity1-media.propertylimbrothers.com/wp-content/uploads/2024/09/04154703/851-Tampines-Street-83_001.jpg','2025-04-07 21:20:33','HDB',1.3496,103.9335,0),(29,'630 Bukit Batok Central','Bukit Batok',505000.00,'(3-room HDB flat, 1130 sqft, recent transactions between $435,000 - $615,000)','https://www.homeguide.com.sg/wp-content/uploads/2021/01/621-bukit-batok-hdb-resale-interior-design-and-renovation-daylight-living.jpg','2025-04-07 21:21:26','HDB',1.349,103.7495,0),(30,'442B Fajar Rd','Bukit Panjang',542888.00,'(3-room HDB flat, 1001 sqft, recent transactions between $432,000 - $542,888)','https://sg1-cdn.pgimgs.com/listing/25523156/UPHO.153714885.V800/442B-Fajar-Road-Dairy-Farm-Bukit-Panjang-Choa-Chu-Kang-Singapore.jpg','2025-04-07 21:22:27','HDB',1.3835,103.769,0),(31,'572 Choa Chu Kang Street 52','Choa Chu Kang',588000.00,'(3-room HDB flat, 990 sqft, recent transactions between $400,000 - $588,000)','https://homeseller.sg/wp-content/uploads/2023/08/d5bd5655-3793-4f76-93f3-365a45d53beb.jpg','2025-04-07 21:23:06','HDB',1.393,103.744,0),(32,'345 Clementi Avenue 5','Clementi',855000.00,'(3-room HDB flat, 1442 sqft, recent transactions between $449,000 - $855,000)','https://sg1-cdn.pgimgs.com/listing/25544493/UPHO.154162494.V800/345-Clementi-Avenue-5-Buona-Vista-West-Coast-Clementi-New-Town-Singapore.jpg','2025-04-07 21:23:40','HDB',1.315,103.765,0),(33,'103 Jurong East Street 13','Jurong East',740000.00,'(5-room HDB flat, 1,292 sqft, recent transactions between $589,000 - $895,000)','https://sg1-cdn.pgimgs.com/listing/25316929/UPHO.151183230.V800/103-Jurong-East-Street-13-Boon-Lay-Jurong-Tuas-Singapore.jpg','2025-04-07 21:24:31','HDB',1.333,103.74,0),(34,'441 Jurong West Avenue 1','Jurong West',530000.00,'(5-room HDB flat, 1,109 sqft, recent transactions between $483,000 - $595,000)','https://sg1-cdn.pgimgs.com/listing/25558402/UPHO.154136479.V800/441-Jurong-West-Avenue-1-Boon-Lay-Jurong-Tuas-Singapore.jpg','2025-04-07 21:25:17','HDB',1.349,103.705,0),(35,'Blk 319B Tengah Park Avenue','Tengah',1030000.00,'(4-room Condominium, 1,109 sqft, recent transactions between $983,000 - $1,095,000)','https://sg1-cdn.pgimgs.com/listing/25562311/UPHO.154187128.V800/158D-Rivervale-Crescent-Hougang-Punggol-Sengkang-Singapore.jpg','2025-04-07 21:26:02','Condo',1.3414,103.415,0),(36,'212 Bishan Street 23','Bishan',898000.00,'(3-room HDB flats, 1,679 sqft, recent transactions between $828,000 - $1,238,000)','https://sg1-cdn.pgimgs.com/listing/25376903/UPHO.154166340.V800/212-Bishan-Street-23-Ang-Mo-Kio-Bishan-Thomson-Singapore.jpg','2025-04-07 21:26:43','HDB',1.357,103.845,0),(37,'12 Telok Blangah Crescent','Bukit Merah',468888.00,'(3-room HDB flat, 752 sqft, recent transactions between $383,000 - $595,000)','https://sg1-cdn.pgimgs.com/listing/25543077/UPHO.153943653.V800/12-Telok-Blangah-Crescent-Harbourfront-Telok-Blangah-Singapore.jpg','2025-04-07 21:27:22','HDB',1.273,103.822,0),(38,'16 Toh Yi Drive','Bukit Timah',1190000.00,'(5-room HDB flat, 1,313 sqft, recent transaction between $828,000 - $1,238,000)','https://plb-integrity1-media.propertylimbrothers.com/wp-content/uploads/2023/07/28144158/16-Toh-Yi-Drive001.jpg','2025-04-07 21:28:02','HDB',1.34,103.775,0);
/*!40000 ALTER TABLE `properties` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `role` varchar(50) NOT NULL DEFAULT 'user',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Jacob','Loh','admin@gmail.com','$2b$10$CzDJ8A/VLFZyZFgZCUP2Pev4woyuVY7FftuIJkWyQIEq4yPAgQVXa','2025-03-10 15:17:29','user'),(2,'Jacob','Loh','jacobloh11@gmail.com','$2b$10$Elx087qWVtF3y6Qav4zmheBrzfJmxKevFiay/pLTHA2ekf0uDPGYy','2025-03-28 08:04:17','user'),(3,'test1','test1','test1@gmail.com','$2b$10$zeCtAAkxp9bSP07QVw67FO7bvTvKX4ji7gDTIoqz7wS5/hVsp.B.C','2025-04-09 03:12:58','user');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-10 15:43:28
