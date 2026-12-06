import numpy as np

class VectorCalculator:
    @staticmethod
    def add(v1, v2):
        return np.add(v1, v2)

    @staticmethod
    def subtract(v1, v2):
        return np.subtract(v1, v2)

    @staticmethod
    def dot(v1, v2):
        return np.dot(v1, v2)

    @staticmethod
    def cross(v1, v2):
        return np.cross(v1, v2)

    @staticmethod
    def triple_scalar(v1, v2, v3):
        return np.dot(v1, np.cross(v2, v3))

    @staticmethod
    def magnitude(v):
        return np.linalg.norm(v)

    @staticmethod
    def normalize(v):
        mag = np.linalg.norm(v)
        if mag == 0:
            raise ValueError("Cannot normalize a zero vector.")
        return v / mag

    @staticmethod
    def angle(v1, v2):
        denom = np.linalg.norm(v1) * np.linalg.norm(v2)
        if denom == 0:
            raise ValueError("Cannot calculate angle with a zero vector.")
        cos_theta = np.dot(v1, v2) / denom
        cos_theta = np.clip(cos_theta, -1.0, 1.0)
        rad = np.arccos(cos_theta)
        return np.degrees(rad)

    @staticmethod
    def project(v, target):
        # Project v onto target
        target_mag_sq = np.dot(target, target)
        if target_mag_sq == 0:
            raise ValueError("Cannot project onto a zero vector.")
        return (np.dot(v, target) / target_mag_sq) * target

class GeometryCalculator:
    @staticmethod
    def point_line_distance(point, line_pt, line_dir):
        dir_norm = line_dir / np.linalg.norm(line_dir)
        v = point - line_pt
        cross_prod = np.cross(v, dir_norm)
        return np.linalg.norm(cross_prod)

    @staticmethod
    def point_plane_distance(point, plane_pt, plane_normal):
        n = plane_normal / np.linalg.norm(plane_normal)
        return np.abs(np.dot(point - plane_pt, n))

    @staticmethod
    def plane_normal(p1, p2, p3):
        v1 = p2 - p1
        v2 = p3 - p1
        normal = np.cross(v1, v2)
        mag = np.linalg.norm(normal)
        if mag == 0:
            raise ValueError("Points are collinear; cannot define a plane.")
        return normal / mag

    @staticmethod
    def line_plane_intersection(line_pt, line_dir, plane_pt, plane_normal):
        n = plane_normal / np.linalg.norm(plane_normal)
        dot_dir_n = np.dot(line_dir, n)
        if np.isclose(dot_dir_n, 0):
            raise ValueError("Line is parallel to the plane; no unique intersection.")
        d = np.dot(plane_pt - line_pt, n) / dot_dir_n
        return line_pt + d * line_dir

class TransformCalculator:
    @staticmethod
    def translate(points, dx, dy, dz):
        translation = np.array([dx, dy, dz])
        return points + translation

    @staticmethod
    def scale(points, sx, sy, sz):
        scale_matrix = np.diag([sx, sy, sz])
        return np.dot(points, scale_matrix)

    @staticmethod
    def rotate(points, angle_deg, axis):
        rad = np.radians(angle_deg)
        axis_mag = np.linalg.norm(axis)
        if axis_mag == 0:
            raise ValueError("Rotation axis cannot be a zero vector.")
        axis = axis / axis_mag
        x, y, z = axis
        c = np.cos(rad)
        s = np.sin(rad)
        C = 1 - c
        
        rotation_matrix = np.array([
            [x*x*C + c,     x*y*C - z*s, x*z*C + y*s],
            [y*x*C + z*s, y*y*C + c,     y*z*C - x*s],
            [z*x*C - y*s, z*y*C + x*s, z*z*C + c]
        ])
        return np.dot(points, rotation_matrix.T)

    @staticmethod
    def euler_rotate(points, roll, pitch, yaw):
        # Roll (X), Pitch (Y), Yaw (Z) in degrees
        rx, ry, rz = np.radians([roll, pitch, yaw])
        
        Rx = np.array([
            [1, 0, 0],
            [0, np.cos(rx), -np.sin(rx)],
            [0, np.sin(rx), np.cos(rx)]
        ])
        Ry = np.array([
            [np.cos(ry), 0, np.sin(ry)],
            [0, 1, 0],
            [-np.sin(ry), 0, np.cos(ry)]
        ])
        Rz = np.array([
            [np.cos(rz), -np.sin(rz), 0],
            [np.sin(rz), np.cos(rz), 0],
            [0, 0, 1]
        ])
        R = np.dot(Rz, np.dot(Ry, Rx))
        return np.dot(points, R.T)
