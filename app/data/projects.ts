export type Project = {
  id: string;
  title: string;
  image: string;
  alt: string;
  description?: string | string[]; // an array shows as bullet points
  links?: { label: string; url: string; text?: string }[];
  skills?: string[];
  extraImages?: { src: string; alt: string }[];
  sideBySide?: { src: string; alt: string }[]; // shown in a row in the popup instead of the main image
};

export const projects: Project[] = [
  {
    id: "pick-and-place",
    title: "UPenn MEAM 5200 Pick-and-Place Competition",
    image: "/assets/portfolio/pick_and_place.jpg",
    alt: "Pick-and-Place Competition",
    description: [
      "Placed 1st of 20 teams",
      "Developed the tower-stacking algorithm, including standing a 100 mm block upright to double its height contribution",
      "Led competition strategy and competition-day operations, resolving field layout differences and robot calibration offsets",
      "With a 4-person team, built an autonomous system that detects blocks with a wrist camera, grasps them, and stacks them against an opposing robot",
      "Team results: 200 mm tower in under 3 minutes in competition and 250 mm in hardware testing; closed-loop turntable catching succeeded on 19 of 19 attempts in Gazebo and 517 of 520 in offline tests",
    ],
    links: [
      { label: "Simulation", url: "https://youtu.be/ZqjnQVY_oSg", text: "Watch Video" },
      { label: "Hardware Tests", url: "https://youtu.be/W3UAuNrK4s0", text: "Watch Video" },
      { label: "Game Day", url: "https://youtu.be/tOQQabe6P_s", text: "Watch Video" },
      { label: "Final Report", url: "/assets/portfolio/meam5200_final.pdf", text: "View PDF" },
    ],
    skills: [
      "Robot Manipulation",
      "Motion Planning",
      "Computer Vision",
      "Sim2real",
      "Franka Panda",
      "Robot Operating System (ROS)",
      "ROS Gazebo",
      "AprilTags",
      "Trajectory Optimization",
      "Python",
    ],
  },
  {
    id: "card-shuffler",
    title: "Automatic Card Shuffler",
    image: "/assets/portfolio/project1.png",
    alt: "Automatic Card Shuffler",
    description: [
      "Designed Autonomous System for shuffling cards for TCGs",
      "Prototyped a dual-flywheel mechanism that shuffled a full Magic: The Gathering deck in 3.5 seconds, with no jams or card damage during testing",
      "Programmed an STM32 microcontroller in C to control DC motors through DRV8833 drivers and interface with ultrasonic and I2C sensors",
      "Designed, soldered, and debugged the electrical system using a multimeter and serial monitoring",
      "Led a 6-person capstone team to further enhance and develop the project for sleeved and unsleeved trading cards, guided by survey feedback from 39 potential users",
      "Modeled parts in SolidWorks and iterated on 3D-printed prototypes, designing for 0.05-0.3 mm fit tolerances",
    ],
    links: [
      { label: "Video Link", url: "https://www.youtube.com/watch?v=cs_fdS0fooY" },
      { label: "Capstone Final Report", url: "/assets/portfolio/capstone.pdf", text: "View PDF" },
    ],
    skills: [
      "STM32 Microcontroller Programming",
      "Embedded Systems",
      "C",
      "I2C Programming",
      "Sensor Integration",
      "Electronic Circuit Design",
      "Electro-Mechanical Design",
      "SolidWorks",
      "3D Printing",
      "Soldering",
    ],
  },
  {
    id: "airflow-tube",
    title: "Self-Stabilizing Airflow Tube",
    image: "/assets/portfolio/project2.png",
    alt: "Self-Stabilizing Airflow Tube",
    description: [
      "Engineered a control system using Airfoils connected to Servos and an IMU to create a self-stabilizing airflow tube activated when wind passes through the system",
      "Applied Fluid Mechanics Principles to derive the mathematical model for the control system",
      "Integrated sensor feedback using IMU for real-time angle correction",
      "Ran sine-sweep system identification on a 4-person team after wind testing diverged from the theoretical model",
      "Designed a lead controller through loop-shaping and ran it on an Arduino, using IMU feedback to stabilize pitch in real time",
      "Modeled and fabricated the test setup including a suspended tube with adjustable airfoil mounts",
      "System uses 2 sg90 servos, Arduino Uno, BNO055 Absolute Orientation IMU",
    ],
    links: [
      {
        label: "Link to Powerpoint",
        url: "https://docs.google.com/presentation/d/1KJg9theQpdgWBQu4l4phxjcih-DgZs0yl37jk4aPrtk/edit?usp=sharing",
        text: "View Slides",
      },
    ],
    skills: [
      "Control Systems Design",
      "MATLAB",
      "Simulink",
      "Arduino",
      "C++",
      "Sensor Integration",
      "I2C Programming",
      "Mechatronics",
      "SolidWorks",
      "3D Printing",
    ],
  },
  {
    id: "lol-predictor",
    title: "League of Legends Championship Predictor",
    image: "/assets/portfolio/project3.jpg",
    alt: "League of Legends Championship Predictor",
    description: [
      "Devised algorithm to predict the League of Legends World Championship winner using Logistic Regression, Random Forests, and LSTMs",
      "Processed data taken from over 2000 games via Excel and Python using Data Cleaning and Feature Engineering",
      "Logistic Regression and Random Forest models achieved 92.79% and 97% accuracy respectively",
    ],
    links: [{ label: "Detailed Video", url: "https://www.youtube.com/watch?v=rhbuzXaauHI" }],
    skills: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Sklearn",
      "Pandas",
      "Feature Engineering",
      "LSTM",
      "Random Forest",
      "Logistic Regression",
    ],
  },
  {
    id: "me2110",
    title: "ME2110 Robotics Competition",
    image: "/assets/portfolio/project4.png",
    alt: "ME2110 Robotics Competition",
    description: [
      "Constructed a robot for competition through CAD, GD&T, and Machining Skills",
      "Programmed an autonomous robot with Arduino using C++",
      "Fabricated with 3D printing, Laser cutting, and Woodworking with various power tools and machines",
      "Familiarized with tools in the Product Development Lifecycle Including HOQ, BOM, Spec Sheet, Morph Chart",
      "Finished top 16 in the class",
    ],
    links: [{ label: "Full Report", url: "/assets/portfolio/2110final.pdf", text: "View PDF" }],
    skills: [
      "Robotics",
      "Mechatronics",
      "Mechanical Product Design",
      "SolidWorks",
      "Prototyping",
      "Machining",
      "3D Printing",
      "Laser Cutting",
      "Arduino",
      "C++",
    ],
  },
  {
    id: "swan-neck",
    title: "Swan-Neck Mount for HyTech Racing",
    image: "/assets/portfolio/project5.png",
    alt: "Swan-Neck Mount",
    description: ["Reduced swan-neck wing mount material by 30% using SolidWorks FEA topology studies"],
    skills: ["SolidWorks", "Finite Element Analysis (FEA)", "Topology Optimization", "Computer-Aided Design (CAD)", "Mechanical Product Design"],
    sideBySide: [
      { src: "/assets/portfolio/swan_neck_original.png", alt: "Swan-neck mount before material reduction" },
      { src: "/assets/portfolio/project5.png", alt: "Swan-neck mount after material reduction" },
    ],
  },
  {
    id: "radio-board",
    title: "Radio Board Redesign for RoboWrestling",
    image: "/assets/portfolio/project6.png",
    alt: "Radio Board PCB Redesign",
    description: [
      "Electrical Sub-team Member for RoboJackets RoboWrestling at Georgia Tech",
      "Rerouted and re-laid out a radio board PCB in Autodesk Eagle, fixing pin access and voltage issues",
    ],
    skills: ["PCB Design", "Autodesk Eagle"],
  },
];

export const research: Project[] = [
  {
    id: "piccolissimo",
    title: "Piccolissimo: Tiny 360° UAV Imager",
    image: "/assets/portfolio/piccolissimo.jpg",
    alt: "Piccolissimo flying robots, maneuverable and mini versions, next to a US quarter",
    description: [
      "Research Assistant and Team Lead in the Modular Robotics Lab (ModLab), GRASP Lab, University of Pennsylvania, advised by Dr. Mark Yim (Sept 2026 – Present)",
      "Leading a 6-person team building an imager for Piccolissimo, the world’s smallest self-powered controllable flying robot",
      "Integrated a 128-pixel TSL1401 linear sensor, nRF54L15 microcontroller board, and J-Link programming/power setup into a working bench prototype that forms 2D images",
      "Developed Zephyr firmware in C with automatic exposure control and live image streaming to a Python viewer at ~40 lines/s",
      "Validating hardware-timed DMA readout and Bluetooth LE streaming for untethered operation",
    ],
    skills: [
      "Embedded Systems",
      "C",
      "nRF Microcontrollers",
      "SPI",
      "Sensor Integration",
      "Image Reconstruction",
      "Computer Vision",
      "SLAM",
      "Electronic Circuit Design",
      "Python",
    ],
  },
  {
    id: "printer-attack",
    title: "3D Printer Undetectable Geometric Attack",
    image: "/assets/portfolio/hackscreenshot.png",
    alt: "3D Printer Undetectable Geometric Attack",
    description: [
      "Research Assistant in the Biorobotics and Human Modeling Laboratory (BRHML), Georgia Institute of Technology, advised by Dr. Jun Ueda (Jan 2026 – May 2026)",
      "Built a hardware proof-of-concept demonstrating visually undetectable sabotage attacks on Delta parallel 3D printers",
      "Designed and assembled a signal-interception system using an STM32 microcontroller, supplementary motor drivers, and a multiplexer",
      "Produced geometric deformations that compromise print strength and functionality",
      "Spoofed the monitoring camera feed in Python to compensate end-effector tracking and hide the attack",
      "Validated signal timing and debugged the electrical system with an oscilloscope and multimeter; presented findings to the research team",
    ],
    skills: ["Oscilloscope", "Multimeter", "STM32", "SPI", "C", "Gcode", "Mechatronics"],
    extraImages: [
      { src: "/assets/portfolio/work_flow_nominal.png", alt: "Standard flowchart" },
      { src: "/assets/portfolio/work_flow_hacked.png", alt: "Hacked flowchart" },
    ],
  },
  {
    id: "ros-migration",
    title: "ROS 1 to ROS 2 Migration for miniature AV",
    image: "/assets/portfolio/research2.png",
    alt: "ROS 1 to ROS 2 Migration",
  },
  {
    id: "ndt-end-effector",
    title: "Nondestructive Testing End Effector",
    image: "/assets/portfolio/research3.png",
    alt: "Nondestructive Testing End Effector",
  },
  {
    id: "foot-sensor-mount",
    title: "Humanoid Robot Foot Sensor Mount",
    image: "/assets/portfolio/research4.png",
    alt: "Humanoid Robot Sensor Mount",
  },
];