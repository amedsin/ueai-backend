-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 29-01-2024 a las 15:10:55
-- Versión del servidor: 10.4.28-MariaDB
-- Versión de PHP: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `db_ueia`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `actividad`
--

CREATE TABLE `actividad` (
  `id_actividad` int(11) NOT NULL,
  `id_curso` int(11) DEFAULT NULL,
  `nombre_act` varchar(40) DEFAULT NULL,
  `descripcion` varchar(100) DEFAULT NULL,
  `fecha_cr` varchar(30) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `actividad`
--

INSERT INTO `actividad` (`id_actividad`, `id_curso`, `nombre_act`, `descripcion`, `fecha_cr`) VALUES
(25, 11, 'esta es la actividad 2', 'esta es la actividad 2', '29/01/2024');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `curso`
--

CREATE TABLE `curso` (
  `id_curso` int(11) NOT NULL,
  `nombre_curso` varchar(50) DEFAULT NULL,
  `id_maestro` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `curso`
--

INSERT INTO `curso` (`id_curso`, `nombre_curso`, `id_maestro`) VALUES
(11, 'Primero A', 19);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `inscrito`
--

CREATE TABLE `inscrito` (
  `id_inscrito` int(11) NOT NULL,
  `id_est` int(11) DEFAULT NULL,
  `id_curso` int(11) DEFAULT NULL,
  `fecha_inscrito` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `inscrito`
--

INSERT INTO `inscrito` (`id_inscrito`, `id_est`, `id_curso`, `fecha_inscrito`) VALUES
(23, 18, 11, '29/01/2024');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `nota_tarea`
--

CREATE TABLE `nota_tarea` (
  `id_nota_tarea` int(11) NOT NULL,
  `id_inscrito_nt` int(11) DEFAULT NULL,
  `id_tarea_nt` int(11) DEFAULT NULL,
  `descripcion` varchar(100) NOT NULL,
  `nota` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `nota_tarea`
--

INSERT INTO `nota_tarea` (`id_nota_tarea`, `id_inscrito_nt`, `id_tarea_nt`, `descripcion`, `nota`) VALUES
(32, 23, 272, 'No hizo nada ', '10');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tarea`
--

CREATE TABLE `tarea` (
  `id_tarea` int(11) NOT NULL,
  `id_curso` int(11) DEFAULT NULL,
  `nombre` varchar(40) DEFAULT NULL,
  `descripcion` varchar(100) NOT NULL,
  `pondera_nota` varchar(10) DEFAULT NULL,
  `fecha_entrega` varchar(30) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `tarea`
--

INSERT INTO `tarea` (`id_tarea`, `id_curso`, `nombre`, `descripcion`, `pondera_nota`, `fecha_entrega`) VALUES
(272, 11, 'Tarea 1', 'esta es la tarea 1', '100', '29/01/2024'),
(273, 11, 'tarea 2', 'esta es la tarea 2', '100', '29/01/2024'),
(274, 11, 'tarea 3', 'est es la tarea 3', '100', '29/01/2024');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id` int(11) NOT NULL,
  `nombres` varchar(50) DEFAULT NULL,
  `ap_paterno` varchar(30) DEFAULT NULL,
  `ap_materno` varchar(30) DEFAULT NULL,
  `ci` varchar(20) DEFAULT NULL,
  `foto` text DEFAULT NULL,
  `correo` varchar(30) DEFAULT NULL,
  `password` varchar(20) DEFAULT NULL,
  `fecha` varchar(30) DEFAULT NULL,
  `tipo` varchar(30) DEFAULT NULL,
  `id_tutor` int(11) DEFAULT NULL,
  `token` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id`, `nombres`, `ap_paterno`, `ap_materno`, `ci`, `foto`, `correo`, `password`, `fecha`, `tipo`, `id_tutor`, `token`) VALUES
(18, 'Carlos', 'Velarde', 'Armaza', '9087901', '1706534030961.jpg', 'carlos@gmail.com', '123456', '29/01/2024', 'estudiante', NULL, 'cUNj3wN4Q4avaHFCqK6Wan:APA91bFtdcvI2dKDS3eAmUHLaS1d0kF2OTb_-KEE8QM0A85qTbglVLXjyjIVhqdqZybHp0PhR6oUMpn5kdrIIEmCfRJuPQ0V8OZD5WIkPPz9cn2WuzyBD_9hFDGGf7jdvVN-_HESh8w3'),
(19, 'Juan Felipe', 'Nigañez ', 'Aliaga', '9087645', '1706535228466.jpg', 'jfniganez@gmail.com', '123456', '29/01/2024', 'profesor', NULL, 'cEW3KfEoTnOct8U50a4_oU:APA91bH6k0NLAXC_vZoWdUfI-cwCx6ywiV23dBlVLer7IqGQObQmb9HjAHMwkKMUal-4KMVV2Eak1jxRa10jeDH_jxB-S_wJw5yeIGMv38Bq6byHUbH0lh7JuM4oLLw8qqC1m52RsLsG');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `actividad`
--
ALTER TABLE `actividad`
  ADD PRIMARY KEY (`id_actividad`),
  ADD KEY `id_curso_fka` (`id_curso`);

--
-- Indices de la tabla `curso`
--
ALTER TABLE `curso`
  ADD PRIMARY KEY (`id_curso`),
  ADD KEY `id_maestro_fk` (`id_maestro`);

--
-- Indices de la tabla `inscrito`
--
ALTER TABLE `inscrito`
  ADD PRIMARY KEY (`id_inscrito`),
  ADD KEY `id_est_fk` (`id_est`),
  ADD KEY `id_curso_fk` (`id_curso`);

--
-- Indices de la tabla `nota_tarea`
--
ALTER TABLE `nota_tarea`
  ADD PRIMARY KEY (`id_nota_tarea`),
  ADD KEY `id_inscrito_fknt` (`id_inscrito_nt`),
  ADD KEY `id_tarea_fknt` (`id_tarea_nt`);

--
-- Indices de la tabla `tarea`
--
ALTER TABLE `tarea`
  ADD PRIMARY KEY (`id_tarea`),
  ADD KEY `id_curso_fkt` (`id_curso`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_tutor_fk` (`id_tutor`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `actividad`
--
ALTER TABLE `actividad`
  MODIFY `id_actividad` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT de la tabla `curso`
--
ALTER TABLE `curso`
  MODIFY `id_curso` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `inscrito`
--
ALTER TABLE `inscrito`
  MODIFY `id_inscrito` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT de la tabla `nota_tarea`
--
ALTER TABLE `nota_tarea`
  MODIFY `id_nota_tarea` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=33;

--
-- AUTO_INCREMENT de la tabla `tarea`
--
ALTER TABLE `tarea`
  MODIFY `id_tarea` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=275;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `actividad`
--
ALTER TABLE `actividad`
  ADD CONSTRAINT `id_curso_fka` FOREIGN KEY (`id_curso`) REFERENCES `curso` (`id_curso`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `curso`
--
ALTER TABLE `curso`
  ADD CONSTRAINT `id_maestro_fk` FOREIGN KEY (`id_maestro`) REFERENCES `usuario` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `inscrito`
--
ALTER TABLE `inscrito`
  ADD CONSTRAINT `id_curso_fk` FOREIGN KEY (`id_curso`) REFERENCES `curso` (`id_curso`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `id_est_fk` FOREIGN KEY (`id_est`) REFERENCES `usuario` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `nota_tarea`
--
ALTER TABLE `nota_tarea`
  ADD CONSTRAINT `id_inscrito_fknt` FOREIGN KEY (`id_inscrito_nt`) REFERENCES `inscrito` (`id_inscrito`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `id_tarea_fknt` FOREIGN KEY (`id_tarea_nt`) REFERENCES `tarea` (`id_tarea`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `tarea`
--
ALTER TABLE `tarea`
  ADD CONSTRAINT `id_curso_fkt` FOREIGN KEY (`id_curso`) REFERENCES `curso` (`id_curso`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD CONSTRAINT `id_tutor_fk` FOREIGN KEY (`id_tutor`) REFERENCES `usuario` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
