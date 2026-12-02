-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password` VARCHAR(255) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `category` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) NULL,
    `iconUrl` VARCHAR(255) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `products` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `description` VARCHAR(255) NULL,
    `price` FLOAT NULL,
    `originalPrice` FLOAT NULL,
    `image` VARCHAR(255) NULL,
    `images` VARCHAR(255) NULL,
    `category` VARCHAR(255) NULL,
    `categoryId` VARCHAR(255) NULL,
    `stock` VARCHAR(255) NULL,
    `rating` FLOAT NULL,
    `reviewCount` INTEGER NULL,
    `brand` VARCHAR(255) NULL,
    `createdAt` VARCHAR(255) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `productdetail` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `tag` VARCHAR(255) NULL,
    `productId` INTEGER NULL,
    `spec` VARCHAR(255) NULL,
    `specValue` VARCHAR(255) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cart` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `productId` INTEGER NOT NULL,
    `count` INTEGER NOT NULL DEFAULT 1,
    `price` FLOAT NOT NULL,
    `category` VARCHAR(255) NOT NULL,
    `userId` INTEGER NOT NULL,
    `image` VARCHAR(255) NOT NULL,

    INDEX `idx_productId`(`productId`),
    INDEX `idx_userId`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `question` (
    `q_id` INTEGER NOT NULL AUTO_INCREMENT,
    `productId` INTEGER NOT NULL,
    `question` VARCHAR(255) NOT NULL,

    INDEX `idx_productId`(`productId`),
    PRIMARY KEY (`q_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `answer` (
    `a_id` INTEGER NOT NULL AUTO_INCREMENT,
    `q_id` INTEGER NOT NULL,
    `content` VARCHAR(500) NOT NULL,
    `helpful` INTEGER NULL,

    INDEX `idx_q_id`(`q_id`),
    PRIMARY KEY (`a_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `order` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `orderNo` VARCHAR(32) NOT NULL,
    `createdAt` DATETIME(0) NOT NULL,
    `status` ENUM('pending', 'shipped', 'completed', 'cancelled') NOT NULL,
    `statusLabel` VARCHAR(32) NOT NULL,
    `total` FLOAT NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `spec` VARCHAR(255) NOT NULL,
    `qty` INTEGER NOT NULL,
    `price` FLOAT NOT NULL,
    `recipient` VARCHAR(64) NOT NULL,
    `address` VARCHAR(255) NOT NULL,
    `payment` VARCHAR(64) NOT NULL,
    `express` VARCHAR(128) NOT NULL,
    `userId` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `address` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tag` VARCHAR(32) NOT NULL,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `name` VARCHAR(64) NOT NULL,
    `tel` VARCHAR(20) NOT NULL,
    `address` VARCHAR(255) NOT NULL,
    `userId` INTEGER NOT NULL,

    INDEX `idx_userId`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `answer` ADD CONSTRAINT `fk_answer_question` FOREIGN KEY (`q_id`) REFERENCES `question`(`q_id`) ON DELETE CASCADE ON UPDATE CASCADE;
