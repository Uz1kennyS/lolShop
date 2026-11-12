/*
 Navicat Premium Dump SQL

 Source Server         : node练习
 Source Server Type    : MySQL
 Source Server Version : 90702 (9.7.2)
 Source Host           : localhost:3306
 Source Schema         : next

 Target Server Type    : MySQL
 Target Server Version : 90702 (9.7.2)
 File Encoding         : 65001

 Date: 12/11/2026 17:27:16
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for products
-- ----------------------------
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `price` float NULL DEFAULT NULL,
  `originalPrice` float NULL DEFAULT NULL,
  `image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `images` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `category` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `categoryId` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `stock` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `rating` float NULL DEFAULT NULL,
  `reviewCount` int NULL DEFAULT NULL,
  `brand` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `createdAt` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 31 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of products
-- ----------------------------
INSERT INTO `products` VALUES (1, 'iPhone 17 Pro Max', '最新款苹果手机，配备A17 Pro芯片，超视网膜XDR显示屏', 9999, 10999, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '电子产品', '1', '50', 4.8, 1250, 'Apple', '2024-05-01 10:00:00');
INSERT INTO `products` VALUES (2, 'MacBook Pro 16英寸', 'M3 Pro芯片，16GB内存，512GB固态硬盘，强劲性能', 19999, 22999, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '电子产品', '1', '30', 4.9, 856, 'Apple', '2024-05-01 10:05:00');
INSERT INTO `products` VALUES (3, '时尚休闲T恤', '100%纯棉，舒适透气，多色可选，百搭基础款', 99, 149, 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '服装', '2', '200', 4.5, 342, 'UrbanThread', '2024-05-01 10:10:00');
INSERT INTO `products` VALUES (4, '北欧风沙发', '简约现代设计，舒适坐感，高回弹海绵座包', 2999, 3999, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '家居', '3', '15', 4.7, 128, 'HomeStyle', '2024-05-01 10:15:00');
INSERT INTO `products` VALUES (6, '有机蜂蜜礼盒', '天然有机蜂蜜，500g装，源自深山纯净花蜜', 128, NULL, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '食品', '5', '80', 4.8, 234, 'Nature', '2024-05-01 10:20:00');
INSERT INTO `products` VALUES (7, '运动跑鞋', '轻便舒适，缓震科技，适合日常慢跑训练', 599, 799, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '运动', '6', '60', 4.7, 412, 'SportMax', '2024-05-01 10:25:00');
INSERT INTO `products` VALUES (8, 'AirPods Pro 2', '主动降噪，空间音频，无线充电盒，长效续航', 1899, 2199, 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '电子产品', '1', '120', 4.9, 1890, 'Apple', '2024-05-01 10:30:00');
INSERT INTO `products` VALUES (9, '27英寸4K显示器', '高色域覆盖，Type-C一线直连，超窄边框设计', 3299, 3999, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '电子产品', '1', '42', 4.6, 318, 'ViewOne', '2024-05-01 10:35:00');
INSERT INTO `products` VALUES (10, '复古高腰直筒牛仔裤', '丹宁水洗工艺，微弹面料，修饰腿型修身百搭', 219, 289, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800,https://images.unsplash.com/photo-1625465004402-d16eb1e01960?w=800,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', '服装', '2', '160', 4.4, 891, 'DenimLab', '2024-05-01 10:40:00');
INSERT INTO `products` VALUES (11, 'MagSafe 三合一无线充电', '同时为手机、手表、耳机充电，磁吸快充', 459, 599, 'https://images.unsplash.com/photo-1585995603413-eb35b5f4a50b?w=800&auto=format&fit=crop&q=80', NULL, '电子产品', '1', '88', 4.5, 204, 'ChargeUp', '2024-05-01 10:45:00');
INSERT INTO `products` VALUES (12, '纯羊绒格纹围巾', '内蒙古羊绒，轻暖亲肤，礼盒包装送礼首选', 368, NULL, 'https://images.unsplash.com/photo-1609803384069-19f3e5a70e75?w=800&auto=format&fit=crop&q=80', NULL, '服装', '2', '95', 4.7, 156, 'WarmNest', '2024-05-01 10:50:00');
INSERT INTO `products` VALUES (13, '白橡木伸缩餐桌', '1.2m ~ 1.6m 伸缩，环保木蜡油，北美进口白橡木', 4599, 5299, 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=800&auto=format&fit=crop&q=80', NULL, '家居', '3', '22', 4.8, 67, 'WoodHue', '2024-05-01 10:55:00');
INSERT INTO `products` VALUES (14, '温和氨基酸洁面乳', '弱酸性配方，洗后不紧绷，温和深层清洁毛孔', 89, NULL, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80', NULL, '美妆', '4', '300', 4.5, 1204, 'PureFoam', '2024-05-01 11:00:00');
INSERT INTO `products` VALUES (15, '台湾高山乌龙茶礼盒', '海拔1200米手采，独立小泡装，香气高雅回甘悠长', 268, 328, 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=80', NULL, '食品', '5', '140', 4.9, 445, 'TeaPeak', '2024-05-01 11:05:00');
INSERT INTO `products` VALUES (16, 'TPE 双色瑜伽垫', '加厚防滑，体位线辅助，附赠收纳包与绑带', 158, NULL, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80', NULL, '运动', '6', '210', 4.6, 512, 'FlexMat', '2024-05-01 11:10:00');
INSERT INTO `products` VALUES (17, '便携蓝牙音箱', '360° 声场，IPX7 防水，12小时超长续航', 399, 499, 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80', NULL, '电子产品', '1', '175', 4.4, 633, 'SoundWave', '2024-05-01 11:15:00');
INSERT INTO `products` VALUES (18, '鹅绒连帽羽绒服', '90% 白鹅绒，防风袖口，可拆卸保暖连帽设计', 1299, 1699, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80', NULL, '服装', '2', '74', 4.7, 289, 'NorthFeather', '2024-05-01 11:20:00');
INSERT INTO `products` VALUES (19, '极简落地阅读灯', '无频闪调光，记忆亮度，金属灯身质感优雅', 429, NULL, 'https://images.unsplash.com/photo-1519219788971-8d9797e0928e?w=800&auto=format&fit=crop&q=80', NULL, '家居', '3', '130', 4.5, 178, 'Lumo', '2024-05-01 11:25:00');
INSERT INTO `products` VALUES (20, '清爽防晒霜 SPF50+', '成膜快不粘腻，全身可用，高倍长效防紫外线', 139, 179, 'https://images.unsplash.com/photo-1728487892215-0d96da2221b7?w=800&auto=format&fit=crop&q=80', NULL, '美妆', '4', '260', 4.3, 967, 'SunGuard', '2024-05-01 11:30:00');
INSERT INTO `products` VALUES (21, '意式深烘咖啡豆 1kg', '阿拉比卡拼配，巧克力坚果风味，香浓油脂丰富', 188, NULL, 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=80', NULL, '食品', '5', '190', 4.8, 722, 'RoastLab', '2024-05-01 11:35:00');
INSERT INTO `products` VALUES (22, '可调节哑铃套装 20kg', '快速档位调节，防滑握把，家用力量塑形训练', 899, 1099, 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format&fit=crop&q=80', NULL, '运动', '6', '48', 4.6, 334, 'IronSet', '2024-05-01 11:40:00');
INSERT INTO `products` VALUES (23, 'AMOLED 智能运动手表', '血氧心率监测，GPS 轨迹，50米防水多运动模式', 899, NULL, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80', NULL, '电子产品', '1', '156', 4.5, 876, 'PulseWear', '2024-05-01 11:45:00');
INSERT INTO `products` VALUES (24, '经典低帮帆布鞋', '硫化鞋底，帆布透气，多色百搭日常出行', 159, NULL, 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=80', NULL, '服装', '2', '320', 4.4, 1543, 'StreetWalk', '2024-05-01 11:50:00');
INSERT INTO `products` VALUES (25, '记忆棉慢回弹护颈枕', '分区承托，可拆洗枕套，贴合颈部释放压力', 199, 259, 'https://images.unsplash.com/photo-1520038410233-7141be7e6f97?w=800&auto=format&fit=crop&q=80', NULL, '家居', '3', '400', 4.6, 2102, 'SleepWell', '2024-05-01 11:55:00');
INSERT INTO `products` VALUES (26, '15% 维C 光感精华', '真空锁鲜瓶身，早晚可用，提亮抗氧焕活肌肤', 259, NULL, 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80', NULL, '美妆', '4', '180', 4.7, 445, 'GlowLab', '2024-05-01 12:00:00');
INSERT INTO `products` VALUES (27, '每日混合坚果罐装 750g', '低温烘烤，无额外添加糖，7种坚果果干科学配比', 98, NULL, 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&auto=format&fit=crop&q=80', NULL, '食品', '5', '500', 4.8, 3301, 'NutDaily', '2024-05-01 12:05:00');
INSERT INTO `products` VALUES (28, '智能计数跳绳', '霍尔传感计数，APP 同步，防绕绳轴承负重手柄', 79, 99, 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&auto=format&fit=crop&q=80', NULL, '运动', '6', '275', 4.2, 612, 'SkipPro', '2024-05-01 12:10:00');
INSERT INTO `products` VALUES (29, '热插拔机械键盘 87 键', 'Gasket 结构，RGB 灯效，全键无冲有线无线双模', 549, 649, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80', NULL, '电子产品', '1', '92', 4.7, 521, 'KeyCraft', '2024-05-01 12:15:00');
INSERT INTO `products` VALUES (30, '反光跑步腰包', '主仓可放手机，水壶位，夜跑反光安全设计', 69, NULL, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80', NULL, '运动', '6', '340', 4.5, 428, 'RunLite', '2024-05-01 12:20:00');

SET FOREIGN_KEY_CHECKS = 1;
