import numpy as np
from PyQt5.QtWidgets import QWidget, QVBoxLayout, QHBoxLayout, QLabel, QLineEdit, QPushButton, QTextEdit
from core.calculator import VectorCalculator

class VectorTab(QWidget):
    def __init__(self):
        super().__init__()
        layout = QVBoxLayout()

        # Vector A Input
        h1 = QHBoxLayout()
        h1.addWidget(QLabel("Vector A (x,y,z):"))
        self.ax = QLineEdit("1"); self.ay = QLineEdit("0"); self.az = QLineEdit("0")
        for w in (self.ax, self.ay, self.az): h1.addWidget(w)
        layout.addLayout(h1)

        # Vector B Input
        h2 = QHBoxLayout()
        h2.addWidget(QLabel("Vector B (x,y,z):"))
        self.bx = QLineEdit("0"); self.by = QLineEdit("1"); self.bz = QLineEdit("0")
        for w in (self.bx, self.by, self.bz): h2.addWidget(w)
        layout.addLayout(h2)

        # Vector C Input (for triple product)
        h3 = QHBoxLayout()
        h3.addWidget(QLabel("Vector C (x,y,z):"))
        self.cx = QLineEdit("0"); self.cy = QLineEdit("0"); self.cz = QLineEdit("1")
        for w in (self.cx, self.cy, self.cz): h3.addWidget(w)
        layout.addLayout(h3)

        # Buttons
        btn_layout = QHBoxLayout()
        self.calc_btn = QPushButton("Calculate Operations")
        self.calc_btn.clicked.connect(self.calculate)
        btn_layout.addWidget(self.calc_btn)
        layout.addLayout(btn_layout)

        # Results
        self.result_box = QTextEdit()
        self.result_box.setReadOnly(True)
        layout.addWidget(self.result_box)

        self.setLayout(layout)

    def get_vectors(self):
        A = np.array([float(self.ax.text()), float(self.ay.text()), float(self.az.text())])
        B = np.array([float(self.bx.text()), float(self.by.text()), float(self.bz.text())])
        C = np.array([float(self.cx.text()), float(self.cy.text()), float(self.cz.text())])
        return A, B, C

    def calculate(self):
        try:
            A, B, C = self.get_vectors()
            add = VectorCalculator.add(A, B)
            sub = VectorCalculator.subtract(A, B)
            dot = VectorCalculator.dot(A, B)
            cross = VectorCalculator.cross(A, B)
            triple = VectorCalculator.triple_scalar(A, B, C)
            mag_a = VectorCalculator.magnitude(A)
            mag_b = VectorCalculator.magnitude(B)
            norm_a = VectorCalculator.normalize(A) if mag_a != 0 else "Undefined (zero vector)"
            angle = VectorCalculator.angle(A, B)
            proj_a_b = VectorCalculator.project(A, B)

            output = (
                f"Vector A: {A}\n"
                f"Vector B: {B}\n"
                f"Vector C: {C}\n-------------------\n"
                f"A + B = {add}\n"
                f"A - B = {sub}\n"
                f"Dot Product (A · B) = {dot:.4f}\n"
                f"Cross Product (A × B) = {cross}\n"
                f"Triple Scalar Product A · (B × C) = {triple:.4f}\n"
                f"Magnitude |A| = {mag_a:.4f}\n"
                f"Magnitude |B| = {mag_b:.4f}\n"
                f"Normalized A = {norm_a}\n"
                f"Angle between A & B = {angle:.2f}°\n"
                f"Projection of A onto B = {proj_a_b}"
            )
            self.result_box.setPlainText(output)
        except Exception as e:
            self.result_box.setPlainText(f"Error: {str(e)}")
