from PyQt5.QtWidgets import QMainWindow, QTabWidget
from gui.vector_tab import VectorTab
from gui.geometry_tab import GeometryTab
from gui.transform_tab import TransformTab

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("3D Calculator Suite")
        self.resize(700, 500)

        self.tabs = QTabWidget()
        self.setCentralWidget(self.tabs)

        self.vector_tab = VectorTab()
        self.geometry_tab = GeometryTab()
        self.transform_tab = TransformTab()

        self.tabs.addTab(self.vector_tab, "Vectors")
        self.tabs.addTab(self.geometry_tab, "Geometry")
        self.tabs.addTab(self.transform_tab, "Transformations")
