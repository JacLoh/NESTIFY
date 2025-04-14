-- MySQL dump 10.13  Distrib 5.7.24, for osx10.9 (x86_64)
--
-- Host: localhost    Database: real_estate
-- ------------------------------------------------------
-- Server version	9.2.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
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
/*!40101 SET character_set_client = utf8 */;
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
/*!40101 SET character_set_client = utf8 */;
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
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `blogs` (
  `blog_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `type` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`blog_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `blogs`
--

LOCK TABLES `blogs` WRITE;
/*!40000 ALTER TABLE `blogs` DISABLE KEYS */;
INSERT INTO `blogs` VALUES (1,1,'5 Budget-Friendly Home Renovation Ideas','Home Improvement','Transform your space without breaking the bank with these affordable renovation hacks.','https://images.ctfassets.net/o2gysnvd04sg/1e96sXuaKhVEknWGg9j9JK/90c4dba12d20c25a850c5f49e822e0a4/Lendi_blog_hero__29___1_.png','2025-04-11 10:32:53'),(2,1,'Essential Repairs Before Selling Your Home','Housing Tips','Maximize your home’s resale value with these crucial pre-sale maintenance tasks.','https://www.redbrickhomes.sg/wp-content/uploads/2022/01/Silvotino_Simei.jpg','2025-04-11 10:32:53'),(3,1,'Understanding Mortgage Loans for First-Time Buyers','Finance','A comprehensive guide to help new buyers navigate the mortgage process with ease.','https://stacked-editorial.sgp1.digitaloceanspaces.com/editorial/wp-content/uploads/2020/04/15211023/home-loan-approval.jpg','2025-04-11 10:32:53'),(4,1,'Top 10 Home Security Upgrades for Peace of Mind','Home Improvement','Keep your property safe with these smart and practical home security improvements.','https://www.redbrickhomes.sg/wp-content/uploads/2022/01/Silvotino_Simei.jpg','2025-04-11 10:32:53'),(5,1,'How to Save for a Down Payment','Finance','Strategic savings tips to help you accumulate enough for your first home’s down payment.','https://wpblogassets.paytm.com/paytmblog/uploads/2023/10/Blog_Paytm_Mortgage-Loan-How-to-Apply-Interest-Rate-1-800x500.jpg','2025-04-11 10:32:53'),(6,1,'DIY Hacks to Boost Your Home’s Value','Home Improvement','Small DIY projects that pack a big punch when it comes to improving home value.','https://www.jkcement.com/wp-content/uploads/2023/12/front-view-house-investments-elements-composition-1024x683-jpg.webp','2025-04-11 10:32:53'),(7,1,'Renting vs. Buying: What’s Right for You?','Housing Tips','Weigh the pros and cons to make the best housing decision for your lifestyle and budget.','https://dropinblog.net/34246798/files/featured/Home_Interior__Budget_Friendly_Once_for_Every_Homeowner.png','2025-04-11 10:32:53'),(8,1,'Smart Home Gadgets That Actually Save Money','Finance','Discover tech tools that reduce utility bills and make your home more efficient.','https://static.wixstatic.com/media/bf8702_d3b29b47d41242649a80a01163e65df3~mv2.jpg/v1/fill/w_754,h_522,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/bf8702_d3b29b47d41242649a80a01163e65df3~mv2.jpg','2025-04-11 10:32:53'),(9,1,'Common First-Time Homebuyer Mistakes to Avoid','Housing Tips','Avoid costly errors by learning from the most common missteps first-time buyers make.','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJKcyJTZrY8rh48RXSDOC3oKYDp41fehsx0w&s','2025-04-11 10:32:53'),(10,1,'How to Refinance Your Home Loan','Finance','Understand when and how to refinance to lower your interest rates and monthly payments.','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZrsLKSVLHYOgUiFL1FOk3JbsEQXu3wb0L2w&s','2025-04-11 10:32:53'),(11,1,'Maximize Small Spaces with These Design Tricks','Home Improvement','Turn compact areas into functional and stylish living spaces with smart design strategies.','https://images.ctfassets.net/rg5y8r6t6cjr/6OtgaBRnouvW7gdQNRtCEA/a277d04af7a42c63f8d5a418fa2d9b58/nojhproduct-moderncoastal-interior-3birdsrenovations-house14-jameshardie-198.jpg','2025-04-11 10:32:53'),(12,1,'Tips to Lower Your Property Tax Bill','Finance','Learn how assessments work and what you can do to reduce your annual property tax costs.','https://cdnassets.hw.net/ab/75/a4bc752f41f288d3e45c29454cdb/9b03a91b55f5408980862881d9255102.jpg','2025-04-11 10:32:53');
/*!40000 ALTER TABLE `blogs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookmarks`
--

DROP TABLE IF EXISTS `bookmarks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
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
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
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
/*!40101 SET character_set_client = utf8 */;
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
INSERT INTO `properties` VALUES (6,'406 Sembawang Dr','Sembawang',519000.00,'(3-room HDB flat, 926-969 sqft, recent transactions between $320,000 - $519,000)','https://renoloft.com.sg/wp-content/uploads/2023/10/672b-yishun-ave-4-4-room-hdb-Living.jpg','2025-04-07 20:54:45','HDB',1.4481,103.8185,93628415),(7,'6 Everton Park','Central',990000.00,'(4-room HDB flat, 1,485 sqft, recent transaction between $948,000 - $1,038,000)','https://renozone.com.sg/wp-content/uploads/2024/02/cba2be05-ad07-4f8f-b4f2-620267bc8c6d.jpg','2025-04-07 20:56:16','HDB',1.277,103.8393,94361729),(8,'126 Aljunied Road','Geylang',610000.00,'(3-room HDB flats, 1,302 sqft, recent transactions between $590,000 - $783,000)','https://s3.ap-southeast-2.amazonaws.com/media.lookboxliving.com/2023/07/edIMG_0089.jpg','2025-04-07 20:56:16','HDB',1.3223,103.8815,97534261),(9,'75 Whampoa Drive','Kallang/Whampoa',390000.00,'(3-room HDB flats, 902 sqft, recent transactions between $340,000 - $443,000)','https://media.asiaone.com/sites/default/files/styles/article_top_image/public/original_images/Jul2019/190712_cover_elpis.jpg?itok=Eqdt4Cts','2025-04-07 20:56:16','HDB',1.321,103.857,98521734),(10,'44 Marine Crescent','Marine Parade',965000.00,'(3-room HDB flat, 1,289 sqft, recent transaction between $940,000 - $1,043,000)','https://media.asiaone.com/sites/default/files/styles/article_top_image/public/original_images/Jul2019/20190717_LOVEyourhome_freespace.jpg?itok=c0epxxo1','2025-04-07 20:56:16','HDB',1.303,103.915,91823641),(11,'181 Stirling Road','Queenstown',1065000.00,'(4-room condominium, 1,209 sqft, recent transaction between $945,000 - $1,143,000)','https://thesmartlocal.com/wp-content/uploads/2021/01/3-room-hdb-11.jpg','2025-04-07 20:56:16','HDB',1.294,103.802,92736482),(12,'80 Lorong 4 Toa Payoh','Toa Payoh',685000.00,'(3-room HDB flats, 1,281 sqft, recent transactions between $660,000 - $970,000)','https://s3.ap-southeast-1.amazonaws.com/propnex-xserver-img/pnimgs/listing/1985/2412/589885/1733124426image754817225.87343.jpg','2025-04-07 20:56:16','HDB',1.334,103.85,91648235),(13,'343 Yishun Avenue 11','Yishun',451000.00,'(3-room HDB flats, 1,163 sqft, recent transactions between $361,000 - $610,000)','https://d213h1b7vxzzl3.cloudfront.net/editor/No-Sofa-HDB-Living-Room-2.jpg','2025-04-07 20:56:16','HDB',1.432,103.846,0),(14,'139 Tampines Street 11','Tampines',632000.00,'(5-room HDB flats, 1,243 sqft, recent transactions between $511,000 - $730,000)','https://squarerooms.com.sg/wp-content/uploads/2020/08/DSC_2786.jpg','2025-04-07 20:56:16','HDB',1.345,103.944,94581236),(15,'304 Clementi Avenue 4','Clementi',448000.00,'(2-room HDB flat, 721 sqft, recent transactions between $416,000 - $530,000)','https://s3.ap-southeast-2.amazonaws.com/media.lookboxliving.com/2022/01/1.hborenFEAT.jpg','2025-04-07 20:56:16','HDB',1.317,103.765,0),(16,'135 Bishan Street 12','Bishan',790000.00,'(4-room HDB flats, 1,102 sqft, recent transactions between $640,000 - $943,000)','https://st.hzcdn.com/simgs/pictures/living-rooms/5-room-hdb-in-sengkang-img~470132120cd8ebf6_14-7077-1-8ea9e99.jpg','2025-04-07 20:56:16','HDB',1.35,103.847,90127845),(17,'305 Shunfu Road','Bishan',651000.00,'(3-room HDB flats, 963 sqft, recent transactions between $561,000 - $710,000)','https://homees.co/articles/wp-content/uploads/2021/02/607A-Edgefield-Plains-4-Room-Resale-Flat-Living-Room.jpeg','2025-04-07 20:56:16','HDB',1.351,103.835,96543728),(18,'220 Serangoon Avenue 4','Serangoon',950000.00,'(4-room HDB flat, 1,355 sqft, recent transaction between $918,000 - $1,020,000)','https://rentinsingapore.com.sg/uploads/picture/file/1940049/hdb-apartment-for-rent_1743820772_large.png','2025-04-07 20:56:16','HDB',1.357,103.868,94217853),(19,'512 Woodlands Drive 14','Woodlands',730000.00,'(3-room HDB flat, 966-999 sqft, recent transactions between $670,000 - $730,000)','https://i0.wp.com/uchify.com/wp-content/uploads/2023/09/wabi-sabi-hdb-11.jpg?resize=1080%2C719&ssl=1','2025-04-07 21:08:14','HDB',1.4346,103.7915,98361745),(20,'644 Yishun Street 61','Yishun',600000.00,'(4-room HDB flat, 921-959 sqft, recent transactions between $570,000 - $660,000)','https://9creation.com.sg/wp-content/uploads/2022/08/IMG_3522-scaled.jpg','2025-04-07 21:11:57','HDB',1.4195,103.8366,91347628),(21,'420 Ang Mo Kio Ave 10','Ang Mo Kio',590000.00,'(4-room HDB flat, 921-959 sqft, recent transactions between $570,000 - $660,000)','https://images.squarespace-cdn.com/content/v1/5c3c4ca8365f02e708cc7c8c/1614500558991-83MP0I9JW2I67CRCUP4Q/Blk%2B70B%2BTelok%2BBlangah%2BHeights%2B-%2B%2B3-Room%2BBTO%2B%288%2Bof%2B12%29.jpg','2025-04-07 21:13:13','HDB',1.3691,103.8561,93128745),(22,'851 Hougang Central','Hougang',1005000.00,'(5-room HDB flat, 1518 sqft, recent transactions between $715,000 - $1,005,000)','https://leinterioraffairs.com/wp-content/uploads/2023/08/LIA-1-1-scaled.jpg','2025-04-07 21:14:42','HDB',1.3726,103.893,97652138),(23,'195B Punggol Rd','Punggol',630000.00,'(3-room HDB flat, 969 sqft, recent transactions between $356,000 - $630,000)','https://d1hy6t2xeg0mdl.cloudfront.net/image/11324/46b53410ec/720-width','2025-04-07 21:15:32','HDB',1.4039,103.9021,98913472),(24,'325B Sengkang East Way','Sengkang',730000.00,'(4-room HDB flat, 969 sqft, recent transactions between $476,000 - 780,000)','https://homeseller.sg/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-18-at-11.52.09-PM.jpeg','2025-04-07 21:16:26','HDB',1.3917,103.8955,91826357),(25,'301 Serangoon Ave 2','Serangoon',668000.00,'(3-room HDB flat, 1001-1033 sqft, recent transactions between $440,000 - $668,000)','https://squarerooms.com.sg/wp-content/uploads/2023/03/DSC_7185.jpg','2025-04-07 21:17:18','HDB',1.3511,103.87,93567218),(26,'84 Bedok North Street 4','Bedok',430000.00,'(3-room HDB flat, 958 sqft, recent transactions between $365,000 - $430,000)','https://www.hometrust.sg/articles/wp-content/uploads/2024/12/scandinavian-living-room-with-vinyl-flooring-and-tv-console-2.jpeg','2025-04-07 21:18:03','HDB',1.3333,103.9388,90248173),(27,'530 Pasir Ris Dr 1','Pasir Ris',950000.00,'(4-room HDB flat, 1130 sqft, recent transactions between $865,000 - $990,000)','https://stacked-editorial.sgp1.digitaloceanspaces.com/editorial/wp-content/uploads/2023/01/04163450/Jason-2.jpg','2025-04-07 21:19:33','HDB',1.373,103.9496,96138472),(28,'851 Tampines Street 83','Tampines',605000.00,'(3-room HDB flat, 1130 sqft, recent transactions between $415,000 - $605,000)','https://starryhomestead.com/wp-content/uploads/2021/01/Hougang-Ave_1-1024x708.webp','2025-04-07 21:20:33','HDB',1.3496,103.9335,91267384),(29,'630 Bukit Batok Central','Bukit Batok',505000.00,'(3-room HDB flat, 1130 sqft, recent transactions between $435,000 - $615,000)','https://www.homeguide.com.sg/wp-content/uploads/2021/01/621-bukit-batok-hdb-resale-interior-design-and-renovation-daylight-living.jpg','2025-04-07 21:21:26','HDB',1.349,103.7495,98426357),(30,'442B Fajar Rd','Bukit Panjang',542888.00,'(3-room HDB flat, 1001 sqft, recent transactions between $432,000 - $542,888)','https://st.hzcdn.com/simgs/pictures/living-rooms/holland-drive-3-room-hdb-i-poise-design-img~cfe14367095b46a8_14-4051-1-c092c39.jpg','2025-04-07 21:22:27','HDB',1.3835,103.769,95731648),(31,'572 Choa Chu Kang Street 52','Choa Chu Kang',588000.00,'(3-room HDB flat, 990 sqft, recent transactions between $400,000 - $588,000)','https://homeseller.sg/wp-content/uploads/2023/08/d5bd5655-3793-4f76-93f3-365a45d53beb.jpg','2025-04-07 21:23:06','HDB',1.393,103.744,90147326),(32,'345 Clementi Avenue 5','Clementi',855000.00,'(3-room HDB flat, 1442 sqft, recent transactions between $449,000 - $855,000)','https://d1hy6t2xeg0mdl.cloudfront.net/image/106435/61883711da/700-width','2025-04-07 21:23:40','HDB',1.315,103.765,91382647),(33,'103 Jurong East Street 13','Jurong East',740000.00,'(5-room HDB flat, 1,292 sqft, recent transactions between $589,000 - $895,000)','https://www.mynicehome.gov.sg/wp-content/uploads/6-Stylish-Open-Concept-Designs-for-HDB-Flats-Cover.jpg','2025-04-07 21:24:31','HDB',1.333,103.74,92581634),(34,'441 Jurong West Avenue 1','Jurong West',530000.00,'(5-room HDB flat, 1,109 sqft, recent transactions between $483,000 - $595,000)','https://picketandrail.com/cdn/shop/articles/3-room-hdb-banner_800x800.jpg?v=1690337029','2025-04-07 21:25:17','HDB',1.349,103.705,97482653),(35,'Blk 319B Tengah Park Avenue','Tengah',1030000.00,'(4-room Condominium, 1,109 sqft, recent transactions between $983,000 - $1,095,000)','https://www.homeguide.com.sg/wp-content/uploads/2019/12/Leedon-Residence-Interior-Design-Renovations-guest-bedroom.jpg','2025-04-07 21:26:02','Condo',1.3414,103.415,95821473),(36,'212 Bishan Street 23','Bishan',898000.00,'(3-room HDB flats, 1,679 sqft, recent transactions between $828,000 - $1,238,000)','https://d1hy6t2xeg0mdl.cloudfront.net/image/330226/c556ba700d/standard','2025-04-07 21:26:43','HDB',1.357,103.845,98746325),(37,'12 Telok Blangah Crescent','Bukit Merah',468888.00,'(3-room HDB flat, 752 sqft, recent transactions between $383,000 - $595,000)','https://www.sheinterior.com.sg/wp-content/uploads/2024/07/DSC_5641-1-scaled.jpg','2025-04-07 21:27:22','HDB',1.273,103.822,93284615),(38,'16 Toh Yi Drive','Bukit Timah',1190000.00,'(5-room HDB flat, 1,313 sqft, recent transaction between $828,000 - $1,238,000)','https://www.hometrust.sg/articles/wp-content/uploads/2019/12/living-room-carpentry.jpg','2025-04-07 21:28:02','HDB',1.34,103.775,81239475);
/*!40000 ALTER TABLE `properties` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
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
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Jacob','Loh','admin@gmail.com','$2b$10$iRErVK5F3fgXtbb8I54.WucKozYo/59if6ucmUBZSAHas.SRywuMK','2025-03-10 15:17:29','user'),(2,'Jacob','Loh','jacobloh11@gmail.com','$2b$10$Elx087qWVtF3y6Qav4zmheBrzfJmxKevFiay/pLTHA2ekf0uDPGYy','2025-03-28 08:04:17','user'),(3,'test1','test1','test1@gmail.com','$2b$10$zeCtAAkxp9bSP07QVw67FO7bvTvKX4ji7gDTIoqz7wS5/hVsp.B.C','2025-04-09 03:12:58','user'),(4,'Rachel','Lin','rachel@gmail.com','$2b$10$/ulxpvJ3kU.n.cL0VAm62OrJ/4WwSqlYM7P59jQNUJ6O1uBV3HbPu','2025-04-11 10:37:29','user');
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

-- Dump completed on 2025-04-14 23:34:23
