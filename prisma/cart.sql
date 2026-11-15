-- ----------------------------
-- Table structure for cart
-- ----------------------------
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `cart`;
CREATE TABLE `cart` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '购物车记录ID',
  `name` varchar(255) NOT NULL COMMENT '商品名称',
  `productId` int NOT NULL COMMENT '商品ID',
  `count` int NOT NULL DEFAULT 1 COMMENT '商品数量',
  `price` float NOT NULL COMMENT '商品单价',
  `category` varchar(255) NOT NULL COMMENT '商品分类',
  `userId` int NOT NULL COMMENT '所属用户',
  `image` varchar(255) NOT NULL COMMENT '商品图片',
  PRIMARY KEY (`id`),
  INDEX `idx_userId` (`userId`),
  INDEX `idx_productId` (`productId`)
) ENGINE = InnoDB AUTO_INCREMENT = 10 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '购物车表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of cart
-- ----------------------------
INSERT INTO `cart` (`id`, `name`, `productId`, `count`, `price`, `category`, `userId`, `image`) VALUES
(1, 'iPhone 17 Pro Max', 1, 19, 9999, '电子产品', 4, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=80'),
(8, 'MacBook Pro 16英寸', 2, 2, 19999, '电子产品', 4, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80'),
(9, '北欧风格沙发', 4, 1, 2999, '家居', 4, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80');

SET FOREIGN_KEY_CHECKS = 1;

