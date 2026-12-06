import numpy as np
from PyQt5.QtWidgets import QWidget, QVBoxLayout, QHBoxLayout, QLabel, QLineEdit, QPushButton, QTextEdit
from core.calculator import GeometryCalculator

class GeometryTab(QWidget):
    def __init__(self):
        super().__init__()
        layout = QVBoxLayout()

        # Point P
        h1 = QHBoxLayout()
        h1.addWidget(QLabel("Point P (x,y,z):"))
        self.px = QLineEdit("1"); self.py = QLineEdit("2"); self.pz = QLineEdit("3")
        for w in (self.px, self.py, self.pz): h1.addWidget(w)
        layout.addLayout(h1)

        # Plane Point
        h2 = QHBoxLayout()
        h2.addWidget(QLabel("Plane Pt (x,y,z):"))
        self.plx = QLineEdit("0"); self.ply = QLineEdit("0"); self.plz = QLineEdit("0")
        for w in (self.plx, self.ply, self.plz): h2.addWidget(w)
        layout.addLayout(h2)

        # Plane Normal
        h3 = QHBoxLayout()
        h3.addWidget(QLabel("Plane Normal (nx,ny,nz):"))
        self.nx = QLineEdit("0"); self.ny = QLineEdit("0"); self.nz = QLineEdit("1")
        for w in (self.nx, self.ny, self.nz): h3.addWidget(w)
        layout.addLayout(h3)

        # Line Direction (for intersection)
        h4 = QHBoxLayout()
        h4.addWidget(QLabel("Line Dir (dx,dy,dz):"))
        self.ldx = QLineEdit("0"); self.ldy = QLineEdit("0"); self.ldz = QLineEdit("-1")
        for w in (self.ldx, self.ldy, self.ldz): h4.addWidget(w)
        layout.addLayout(h4)

        # Button
        self.calc_btn = QPushButton("Calculate Geometry")
        self.calc_btn.clicked.connect(self.calculate)
        layout.addWidget(self.calc_btn)

        # Results
        self.result_box = QTextEdit()
        self.result_box.setReadOnly(True)
        layout.addWidget(self.result_box)

        self.setLayout(layout)

    def calculate(self):
        try:
            pt = np.array([float(self.px.text()), float(self.py.text()), float(self.pz.text())])
            plane_pt = np.array([float(self.plx.text()), float(self.ply.text()), float(self.plz.text())])
            plane_norm = np.array([float(self.nx.text()), float(self.ny.text()), float(self.nz.text())])
            line_dir = np.array([float(self.ldx.text()), float(self.ldy.text()), float(self.ldz.text())])

            dist_plane = GeometryCalculator.point_plane_distance(pt, plane_pt, plane_norm)
            
            intersect = None
            try:
                intersect = GeometryCalculator.line_plane_intersection(pt, line_dir, plane_pt, plane_norm)
            except Exception as e:
                intersect_msg = str(e)

            output = (
                f"Point P: {pt}\n"
                f"Plane Point: {plane_pt}, Normal: {plane_norm}\n-------------------\n"
                f"Distance from Point to Plane = {dist_plane:.4f}\n"
            )
            if intersect is not None:
                output += f"Line-Plane Intersection = {intersect}\n"
            else:
                output += f"Line-Plane Intersection: {intersect_msg}\n"

            self.result_box.setPlainText(output)
        except Exception as e:
            self.result_box.setPlainText(f"Error: {str(e)}")
