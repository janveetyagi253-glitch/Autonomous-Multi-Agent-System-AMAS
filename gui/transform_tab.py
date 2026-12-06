import numpy as np
from PyQt5.QtWidgets import QWidget, QVBoxLayout, QHBoxLayout, QLabel, QLineEdit, QPushButton, QTextEdit
from core.calculator import TransformCalculator

class TransformTab(QWidget):
    def __init__(self):
        super().__init__()
        layout = QVBoxLayout()

        # Point Input
        h1 = QHBoxLayout()
        h1.addWidget(QLabel("Point P (x,y,z):"))
        self.px = QLineEdit("1"); self.py = QLineEdit("2"); self.pz = QLineEdit("3")
        for w in (self.px, self.py, self.pz): h1.addWidget(w)
        layout.addLayout(h1)

        # Translation Input
        h2 = QHBoxLayout()
        h2.addWidget(QLabel("Translate (dx,dy,dz):"))
        self.dx = QLineEdit("1"); self.dy = QLineEdit("1"); self.dz = QLineEdit("1")
        for w in (self.dx, self.dy, self.dz): h2.addWidget(w)
        layout.addLayout(h2)

        # Scale Input
        hs = QHBoxLayout()
        hs.addWidget(QLabel("Scale (sx,sy,sz):"))
        self.sx = QLineEdit("2"); self.sy = QLineEdit("2"); self.sz = QLineEdit("2")
        for w in (self.sx, self.sy, self.sz): hs.addWidget(w)
        layout.addLayout(hs)

        # Rotation Input
        h3 = QHBoxLayout()
        h3.addWidget(QLabel("Rotate Axis/Angle: Ang(deg) & (x,y,z):"))
        self.ang = QLineEdit("90")
        self.rx = QLineEdit("0"); self.ry = QLineEdit("0"); self.rz = QLineEdit("1")
        for w in (self.ang, self.rx, self.ry, self.rz): h3.addWidget(w)
        layout.addLayout(h3)

        # Euler Rotation Input
        he = QHBoxLayout()
        he.addWidget(QLabel("Euler Roll, Pitch, Yaw (deg):"))
        self.roll = QLineEdit("0"); self.pitch = QLineEdit("0"); self.yaw = QLineEdit("0")
        for w in (self.roll, self.pitch, self.yaw): he.addWidget(w)
        layout.addLayout(he)

        # Button
        self.calc_btn = QPushButton("Apply Transformations")
        self.calc_btn.clicked.connect(self.calculate)
        layout.addWidget(self.calc_btn)

        # Results
        self.result_box = QTextEdit()
        self.result_box.setReadOnly(True)
        layout.addWidget(self.result_box)

        self.setLayout(layout)

    def calculate(self):
        try:
            pt = np.array([[float(self.px.text()), float(self.py.text()), float(self.pz.text())]])
            
            # Translation
            t_vec = (float(self.dx.text()), float(self.dy.text()), float(self.dz.text()))
            translated = TransformCalculator.translate(pt, *t_vec)

            # Scale
            s_vec = (float(self.sx.text()), float(self.sy.text()), float(self.sz.text()))
            scaled = TransformCalculator.scale(pt, *s_vec)

            # Rotation
            angle = float(self.ang.text())
            axis = np.array([float(self.rx.text()), float(self.ry.text()), float(self.rz.text())])
            rotated = TransformCalculator.rotate(pt, angle, axis)

            # Euler Rotation
            r = float(self.roll.text())
            p = float(self.pitch.text())
            y = float(self.yaw.text())
            euler_rotated = TransformCalculator.euler_rotate(pt, r, p, y)

            output = (
                f"Original Point: {pt[0]}\n"
                f"Translated Point: {translated[0]}\n"
                f"Scaled Point: {scaled[0]}\n"
                f"Rotated Point (Axis {axis}, {angle}°): {rotated[0]}\n"
                f"Euler Rotated Point (Roll {r}°, Pitch {p}°, Yaw {y}°): {euler_rotated[0]}\n"
            )
            self.result_box.setPlainText(output)
        except Exception as e:
            self.result_box.setPlainText(f"Error: {str(e)}")
