// Default VLSI Insights Training Programs Catalog (shared by programs.html & admin.html)
window.VLSI_DEFAULT_PROGRAMS = [
  {
    "id": "rtl-design",
    "category": "vlsi",
    "subtrack": "frontend",
    "categoryLabel": "VLSI Frontend",
    "icon": "cpu",
    "title": "RTL Design",
    "subtitle": "Digital + Verilog Training Program",
    "duration": "8 Weeks",
    "level": "Foundational",
    "price": "35,000/-",
    "priceNum": 35000,
    "brochure": "images/RTL1-1086x1536.png",
    "brochureTitle": "Digital + Verilog Training Program Brochure",
    "description": "Learn the art of hardware description. Master synthesizable Verilog HDL, synchronous sequential logic, state machine architectures, and combinational datapath design.",
    "topics": [
      "Digital Electronics Core Concepts & Timing Fundamentals",
      "Synthesizable Verilog HDL Syntax, Operators & FSM Design",
      "Industry Projects: SPI and UART Protocol Controllers",
      "Live Classes, Hands-on Lab Assignments & Certification"
    ],
    "prerequisites": "Basic digital electronics and Boolean algebra.",
    "modules": [
      {
        "title": "Module 1: Digital Electronics Core Concepts",
        "topics": [
          "Boolean algebra, logic gates, and gate delay analysis",
          "Combinational circuits: adders, multiplexers, decoders",
          "Timing parameters: setup time, hold time, propagation delay"
        ]
      },
      {
        "title": "Module 2: Synthesizable Verilog HDL Architecture",
        "topics": [
          "Module hierarchy, ports, nets, and data types",
          "Continuous assignments vs procedural always blocks",
          "Avoiding inferred latches and race conditions"
        ]
      },
      {
        "title": "Module 3: Sequential Logic & FSM Control Units",
        "topics": [
          "D flip-flops with synchronous vs asynchronous reset",
          "Moore vs Mealy finite state machine implementations",
          "State encoding trade-offs: Binary, Gray, and One-Hot"
        ]
      },
      {
        "title": "Module 4: Real-World Industry Hardware Projects",
        "topics": [
          "UART Transmitter & Receiver controller with baud rate generator",
          "SPI Master/Slave serial bus interface controller",
          "Self-checking testbench architecture and waveform verification"
        ]
      }
    ]
  },
  {
    "id": "verification",
    "category": "vlsi",
    "subtrack": "frontend",
    "categoryLabel": "VLSI Frontend",
    "icon": "shield-check",
    "title": "Verification",
    "subtitle": "4 Months, Core VLSI Verification (SV + UVM)",
    "duration": "4 Months",
    "level": "Job-Oriented",
    "price": "35,000/-",
    "priceNum": 35000,
    "brochure": "images/Verification.webp",
    "brochureTitle": "4 Months - Core VLSI Verification Brochure",
    "description": "Complete job-oriented training program. Master SystemVerilog core concepts, UVM testbench architecture, TCL scripting automation, and protocol verification.",
    "topics": [
      "SystemVerilog Core Concepts: OOP, Constraints & Virtual Interfaces",
      "Universal Verification Methodology (UVM 1.2) Architecture",
      "TCL Scripting Basics & Simulation Flow Automation",
      "Protocol Projects: AXI, AHB, UART, SPI, I2C Verification"
    ],
    "prerequisites": "Understanding of Verilog HDL and digital logic concepts.",
    "modules": [
      {
        "title": "Module 1: SystemVerilog Core Verification Concepts",
        "topics": [
          "OOP concepts in SystemVerilog: classes, encapsulation, inheritance",
          "Randomization techniques and constraint solving",
          "Inter-process communication (IPC) with mailboxes, semaphores & events",
          "Interfaces and virtual interfaces for clean DUT abstraction"
        ]
      },
      {
        "title": "Module 2: Universal Verification Methodology (UVM)",
        "topics": [
          "UVM components, phased execution, and factory overrides",
          "Sequences, sequence items, and hierarchical sequencers",
          "Building scalable drivers, monitors, agents, and environments",
          "Scoreboard design and functional coverage integration"
        ]
      },
      {
        "title": "Module 3: Scripting & Automation for Verification Flows",
        "topics": [
          "TCL scripting fundamentals for simulation control",
          "Automating compilation, elaboration, and batch runs in Questa/VCS",
          "Regression scripting concepts, seed sweeps, and log parsing"
        ]
      },
      {
        "title": "Module 4: Protocol-Based Industry Verification Projects",
        "topics": [
          "AMBA AXI4 / AHB protocol testbench architecture",
          "UART / SPI / I2C peripheral functional verification",
          "100% code and functional coverage sign-off closure"
        ]
      }
    ]
  },
  {
    "id": "assertions",
    "category": "vlsi",
    "subtrack": "frontend",
    "categoryLabel": "VLSI Frontend",
    "icon": "check-circle-2",
    "title": "Assertions",
    "subtitle": "1 Month, SVA and Assertion-Based Verification",
    "duration": "1 Month",
    "level": "Advanced",
    "price": "30,000/-",
    "priceNum": 30000,
    "brochure": "images/Assertions.webp",
    "brochureTitle": "1 Month - Core VLSI Assertion Training Brochure",
    "description": "Complete job-oriented training program. Master SystemVerilog Assertions (SVA), concurrent sequences, temporal logic, and formal assertion-based verification (ABV).",
    "topics": [
      "Basics of SystemVerilog Assertion (SVA) Syntax & Clocking",
      "Immediate vs Concurrent Assertions & Temporal Sequences",
      "Assertion Control: Action Blocks, Clocking Blocks & Testbench Use",
      "Real-World Assertion-Based Verification (ABV) Projects"
    ],
    "prerequisites": "Working knowledge of SystemVerilog or Verilog RTL.",
    "modules": [
      {
        "title": "Module 1: Introduction to Assertions & SVA Fundamentals",
        "topics": [
          "Role of assertions in simulation and formal verification",
          "Immediate assertions vs deferred immediate assertions",
          "Basics of SystemVerilog Assertion (SVA) syntax and execution semantics"
        ]
      },
      {
        "title": "Module 2: Concurrent Assertions & Temporal Sequences",
        "topics": [
          "Sampled value functions: $rose, $fell, $stable, $past",
          "Cycle delay operators (##n, ##[min:max]) and consecutive repetition",
          "Sequence operators: and, intersect, within, throughout"
        ]
      },
      {
        "title": "Module 3: Assertion Control & Testbench Architecture Integration",
        "topics": [
          "Overlapped (|->) vs non-overlapped (|=>) implication",
          "Assertion control: action blocks, severity levels ($error, $fatal)",
          "Binding SVA checkers to RTL without modifying source design files"
        ]
      },
      {
        "title": "Module 4: Coverage with Assertions & Real-World Projects",
        "topics": [
          "Cover properties: measuring assertion hits and coverage holes",
          "Writing protocol checkers for AMBA bus standards",
          "Best practices for debugging assertion failures in waveform viewers"
        ]
      }
    ]
  },
  {
    "id": "functional-coverage",
    "category": "vlsi",
    "subtrack": "frontend",
    "categoryLabel": "VLSI Frontend",
    "icon": "target",
    "title": "Functional Coverage",
    "subtitle": "Coverage-Driven Verification & Closure",
    "duration": "6 Weeks",
    "level": "Advanced",
    "price": "30,000/-",
    "priceNum": 30000,
    "brochure": "images/Verification.webp",
    "brochureTitle": "Coverage-Driven Verification Curriculum",
    "description": "Achieve 100% verification sign-off. Learn coverage-driven verification (CDV), covergroups, coverpoints, cross-coverage, and coverage metric closure.",
    "topics": [
      "Code Coverage (Line, Branch, Condition, FSM) vs Functional Coverage",
      "Covergroup Syntax, Sample Events & Options",
      "Coverpoints, Transitions, Wildcard Bins & Cross-Coverage",
      "Coverage Database Merging, Analysis & Sign-off Closure"
    ],
    "prerequisites": "SystemVerilog testbench knowledge.",
    "modules": [
      {
        "title": "Module 1: Foundations of Coverage-Driven Verification (CDV)",
        "topics": [
          "Measuring verification completeness mathematically",
          "Mapping verification matrix points to functional coverage models",
          "Code coverage vs functional coverage holes"
        ]
      },
      {
        "title": "Module 2: Defining Covergroups, Coverpoints & Explicit Bins",
        "topics": [
          "Covergroup instantiation in classes and packages",
          "Specifying value bins, auto_bin_max, and default bins",
          "Transition bins and sequence coverage patterns"
        ]
      },
      {
        "title": "Module 3: Cross Coverage, Conditional Sampling & Illegal Bins",
        "topics": [
          "Cross coverage between multiple coverpoints",
          "Filtering illegal combinations with ignore_bins and illegal_bins",
          "Conditional coverage sampling using iff constructs"
        ]
      },
      {
        "title": "Module 4: Unified Coverage Database (UCDB) & Sign-Off Analysis",
        "topics": [
          "Saving and merging UCDB coverage databases across multiple regression seeds",
          "Coverage hole analysis and targeted constraint tuning",
          "Executive coverage sign-off metrics and reporting"
        ]
      }
    ]
  },
  {
    "id": "sta",
    "category": "vlsi",
    "subtrack": "frontend",
    "categoryLabel": "VLSI Frontend",
    "icon": "clock",
    "title": "STA",
    "subtitle": "Static Timing Analysis & Timing Closure",
    "duration": "6 Weeks",
    "level": "Core Track",
    "price": "20,000/-",
    "priceNum": 20000,
    "brochure": null,
    "description": "Master timing closure for silicon tape-out. Understand setup and hold slacks, clock domain crossing (CDC), SDC timing constraints, and multi-corner analysis.",
    "topics": [
      "Static Timing Analysis Principles: Setup & Hold Slack Equations",
      "Clock Domain Crossing (CDC), Multicycle & False Paths",
      "Synopsys Design Constraints (SDC): create_clock & I/O Delays",
      "Timing Optimization Strategies & Engineering Change Orders (ECO)"
    ],
    "prerequisites": "Fundamentals of digital logic gates and sequential flip-flop timing.",
    "modules": [
      {
        "title": "Module 1: Timing Fundamentals & Path Classification",
        "topics": [
          "Setup and hold timing equations with clock skew and jitter",
          "Data arrival time vs data required time",
          "Four types of timing paths: in-to-reg, reg-to-reg, reg-to-out, in-to-out"
        ]
      },
      {
        "title": "Module 2: SDC Timing Constraints Formulation",
        "topics": [
          "Clock definitions: primary, generated, and virtual clocks",
          "Input and output delay constraints modeling external board delays",
          "Setting multicycle paths and false path timing exceptions"
        ]
      },
      {
        "title": "Module 3: Clock Tree Quality & On-Chip Variation (OCV)",
        "topics": [
          "Clock skew, latency, and uncertainty budgets",
          "Process, voltage, and temperature (PVT) operating corners",
          "Derate factors and Advanced On-Chip Variation (AOCV)"
        ]
      },
      {
        "title": "Module 4: Timing Violation Diagnosis & Sign-off Closure",
        "topics": [
          "Analyzing timing reports in PrimeTime / Tempus",
          "Fixing setup violations via buffer sizing and VT swapping",
          "Hold violation fixes, min-delay padding, and post-layout ECO flow"
        ]
      }
    ]
  },
  {
    "id": "physical-design",
    "category": "vlsi",
    "subtrack": "backend",
    "categoryLabel": "VLSI Backend",
    "icon": "layers",
    "title": "Physical Design",
    "subtitle": "Netlist to GDSII Flow & Sign-Off",
    "duration": "Industry Track",
    "level": "Sub-Job Profile",
    "price": "Inquire",
    "priceNum": 0,
    "isNameOnly": true,
    "brochure": null,
    "description": "Comprehensive backend ASIC implementation track covering logic synthesis, floorplanning, placement, clock tree synthesis (CTS), routing, and physical tape-out closure.",
    "topics": [
      "Logic Synthesis & Gate-Level Netlist Generation",
      "Floorplanning, Power Mesh & Macro Placement",
      "Clock Tree Synthesis (CTS) & Clock Skew Optimization",
      "Detailed Routing, DRC/LVS Cleaning & GDSII Sign-Off"
    ],
    "prerequisites": "Digital design fundamentals and familiarity with CMOS logic."
  },
  {
    "id": "physical-verification",
    "category": "vlsi",
    "subtrack": "backend",
    "categoryLabel": "VLSI Backend",
    "icon": "check-square",
    "title": "Physical Verification",
    "subtitle": "DRC, LVS, Antenna & ERC Sign-Off",
    "duration": "Industry Track",
    "level": "Sub-Job Profile",
    "price": "Inquire",
    "priceNum": 0,
    "isNameOnly": true,
    "brochure": null,
    "description": "Silicon fabrication verification ensuring 100% compliance with foundry rules, layout-versus-schematic equivalence, antenna rule fixes, and electrostatic discharge protection.",
    "topics": [
      "Design Rule Checking (DRC) & Complex Violation Resolution",
      "Layout Versus Schematic (LVS) Extraction & Mismatch Debugging",
      "Antenna Effect Mitigation & Diode Insertion",
      "Dummy Metal Fill Insertion & Foundry Mask Sign-Off"
    ],
    "prerequisites": "Basic knowledge of VLSI physical layout and EDA verification flows."
  },
  {
    "id": "floorplan",
    "category": "vlsi",
    "subtrack": "backend",
    "categoryLabel": "VLSI Backend",
    "icon": "layout-grid",
    "title": "Floorplanning",
    "subtitle": "Silicon Budgeting & Power Grid Architecture",
    "duration": "Industry Track",
    "level": "Sub-Job Profile",
    "price": "Inquire",
    "priceNum": 0,
    "isNameOnly": true,
    "brochure": null,
    "description": "Strategic silicon budgeting, core area estimation, IO pad allocation, macro clustering, and low-IR drop power distribution mesh design.",
    "topics": [
      "Die Sizing, Aspect Ratio & Utilization Budgeting",
      "Macro Clustering, Channel Sizing & Flyline Analysis",
      "Core Power Rings, Stripe Meshes & Low-IR Drop Planning",
      "IO Pad Ring Routing & Early Congestion Heatmaps"
    ],
    "prerequisites": "Understanding of ASIC chip layout and packaging interfaces."
  },
  {
    "id": "arduino",
    "category": "embedded",
    "categoryLabel": "Embedded Systems",
    "icon": "microchip",
    "title": "Arduino",
    "subtitle": "Microcontroller Architecture & Prototyping",
    "duration": "4 Weeks",
    "level": "Foundational",
    "price": "20,000/-",
    "priceNum": 20000,
    "brochure": null,
    "description": "Hands-on physical computing and embedded prototyping. Master microcontroller architecture, C/C++ programming, sensor interfacing, and actuator control.",
    "topics": [
      "ATmega Microcontroller Architecture & Memory Map",
      "Digital/Analog I/O, Timers, Interrupts & PWM Signals",
      "Sensor Integration (Ultrasonic, Temp/Humidity, Accelerometers)",
      "Communication Protocols: UART, I2C, and SPI Interfacing"
    ],
    "prerequisites": "Basic programming concepts and curiosity for hardware.",
    "modules": [
      {
        "title": "Module 1: Microcontroller Fundamentals & Architecture",
        "topics": [
          "Harvard architecture, flash memory, SRAM, and EEPROM",
          "AVR core registers and execution pipeline",
          "Arduino toolchain, bootloaders, and ISP programming"
        ]
      },
      {
        "title": "Module 2: GPIO Interfacing, Pushbuttons & Actuators",
        "topics": [
          "Digital read/write, pin mode configurations, pull-up resistors",
          "Software and hardware button debouncing techniques",
          "Relay control, transistor switches, and DC motor drivers"
        ]
      },
      {
        "title": "Module 3: Analog Sensing, ADC & PWM Signals",
        "topics": [
          "10-bit successive approximation ADC operation",
          "Sensor calibration, voltage dividers, and noise filtering",
          "Hardware PWM generation for LED dimming and servo motors"
        ]
      },
      {
        "title": "Module 4: Communication Protocols & Practical Projects",
        "topics": [
          "Hardware UART serial data framing and baud rates",
          "I2C master/slave bus communication with OLED displays",
          "SPI bus interfacing for high-speed SD card logging"
        ]
      }
    ]
  },
  {
    "id": "raspberry-pi",
    "category": "embedded",
    "categoryLabel": "Embedded Systems",
    "icon": "server",
    "title": "Raspberry Pi",
    "subtitle": "2 Months, Raspberry Pi and Embedded IoT",
    "duration": "2 Months",
    "level": "Specialized",
    "price": "25,000/-",
    "priceNum": 25000,
    "brochure": "images/raspberry-pi.webp",
    "brochureTitle": "2 Months - Raspberry Pi Training Program Brochure",
    "description": "Learn, build, automate, and innovate. Comprehensive training on single-board computer architecture, Linux OS, Python GPIO, sensor bus protocols, and edge IoT.",
    "topics": [
      "Linux OS & Command Line Basics, Shell Automation",
      "GPIO Programming with Python (gpiozero & RPi.GPIO)",
      "I2C, SPI, UART Communication & Sensor/Module Interfacing",
      "Camera & Display Integration, Edge IoT & MQTT Dashboards"
    ],
    "prerequisites": "Basic Python programming and fundamental electronics.",
    "modules": [
      {
        "title": "Module 1: Introduction to Raspberry Pi & Linux Environment",
        "topics": [
          "ARM SoC architecture, memory layout, and peripheral buses",
          "Headless setup, Linux OS installation, and SSH command line basics",
          "Linux filesystem, permissions, and package management (APT)"
        ]
      },
      {
        "title": "Module 2: Python GPIO Programming & Hardware Interfacing",
        "topics": [
          "Controlling LEDs, pushbuttons, relays, and motor drivers with Python",
          "Reading digital & analog sensors (temperature, ultrasonic, motion)",
          "Software debouncing and hardware interrupt handling"
        ]
      },
      {
        "title": "Module 3: Communication Protocols & Peripherals",
        "topics": [
          "I2C protocol communication with OLED displays and RTC modules",
          "SPI protocol high-speed sensor reading",
          "UART serial telemetry with microcontrollers and GPS modules"
        ]
      },
      {
        "title": "Module 4: Camera Integration, Edge IoT & Automation",
        "topics": [
          "Camera module interfacing, live streaming, and image capture",
          "Publishing sensor telemetry over MQTT to cloud brokers",
          "Python automation scripts and running background systemd services"
        ]
      }
    ]
  },
  {
    "id": "ai-model",
    "category": "embedded",
    "categoryLabel": "Embedded Systems",
    "icon": "brain",
    "title": "AI Model",
    "subtitle": "Edge AI & TinyML on Embedded Hardware",
    "duration": "4 Weeks",
    "level": "Specialized",
    "price": "10,000/-",
    "priceNum": 10000,
    "brochure": null,
    "description": "Bring artificial intelligence to silicon edge devices. Train, quantize, and deploy lightweight neural network models on microcontrollers and embedded Linux single-board computers.",
    "topics": [
      "Introduction to TinyML & Edge Artificial Intelligence",
      "Model Optimization: Quantization (INT8) & Pruning",
      "Deploying Neural Networks on Microcontrollers & ARM SoC",
      "Real-Time Edge Inference for Audio, Vision & Sensor Telemetry"
    ],
    "prerequisites": "Basic Python programming and understanding of elementary mathematics.",
    "modules": [
      {
        "title": "Module 1: Edge AI Foundations & Hardware Constraints",
        "topics": [
          "Resource budgets: Flash memory, SRAM, and compute limitations",
          "TinyML vs Cloud AI trade-offs and latency considerations",
          "Sensor datasets collection and pre-processing pipeline"
        ]
      },
      {
        "title": "Module 2: Model Training & Post-Training Quantization",
        "topics": [
          "Training shallow neural networks in TensorFlow / PyTorch",
          "Post-training INT8 quantization and weight pruning",
          "Converting models to TensorFlow Lite (.tflite) format"
        ]
      },
      {
        "title": "Module 3: TensorFlow Lite for Microcontrollers (TFLM)",
        "topics": [
          "TFLM runtime architecture and static tensor arena allocation",
          "Deploying model byte arrays into C++ embedded firmware",
          "Benchmarking inference latency and energy consumption"
        ]
      },
      {
        "title": "Module 4: Live Edge Projects & Sensor Classification",
        "topics": [
          "Keyword spotting / voice trigger on microcontroller microphone",
          "Vibration anomaly detection on accelerometer telemetry",
          "Edge vision inference on Raspberry Pi camera streams"
        ]
      }
    ]
  },
  {
    "id": "spartan",
    "category": "fpga",
    "categoryLabel": "FPGA",
    "icon": "zap",
    "title": "Spartan",
    "subtitle": "Cost-Optimized FPGA Design & Board Bring-up",
    "duration": "3 Months",
    "level": "Hardware Specialized",
    "price": "25,000/-",
    "priceNum": 25000,
    "brochure": "images/FPGA.webp",
    "brochureTitle": "FPGA Architecture & Implementation Brochure",
    "description": "Cost-optimized hardware implementation on in-house manufactured development boards. Master Xilinx Spartan FPGA architectures, resource-efficient design, and board interfacing.",
    "topics": [
      "Spartan FPGA Architecture & Logic Cell Utilization",
      "Hardware Bring-Up on In-House Manufactured Boards",
      "Serial Communication (UART/SPI) Hardware Controllers",
      "Seven-Segment Displays, VGA Controllers & Board Peripherals"
    ],
    "prerequisites": "Basic Verilog HDL or digital electronics knowledge.",
    "modules": [
      {
        "title": "Module 1: Spartan FPGA Architecture & Hardware Resources",
        "topics": [
          "Spartan-6 vs Spartan-7 architectural comparisons",
          "Logic cells, slice architecture, and distributed RAM",
          "Clock distribution networks and Digital Clock Managers (DCM)"
        ]
      },
      {
        "title": "Module 2: Logic Synthesis & Resource Optimization",
        "topics": [
          "Minimizing LUT utilization through clean coding styles",
          "Pipelining high-fanout nets for timing optimization",
          "Pin assignment (UCF/XDC) and I/O standard configurations (LVCMOS)"
        ]
      },
      {
        "title": "Module 3: Peripheral Controllers from Scratch in Verilog",
        "topics": [
          "Baud-rate generator and UART transmitter/receiver state machines",
          "Seven-segment display time-multiplexed controller",
          "VGA timing generator and 640x480 pixel frame buffer"
        ]
      },
      {
        "title": "Module 4: Board Bring-up, Bitstream Download & Testing",
        "topics": [
          "JTAG configuration and onboard SPI flash PROM programming",
          "Hardware debugging using logic analyzers and oscilloscopes",
          "Capstone: Building a complete digital controller on Spartan hardware"
        ]
      }
    ]
  },
  {
    "id": "artix-7",
    "category": "fpga",
    "categoryLabel": "FPGA",
    "icon": "hard-drive",
    "title": "Artix-7",
    "subtitle": "3 Months - Basic Level FPGA Training on Artix-7",
    "duration": "3 Months",
    "level": "Specialized",
    "price": "30,000/-",
    "priceNum": 30000,
    "brochure": "images/FPGA.webp",
    "brochureTitle": "3 Months - Basic Level FPGA Training on Artix-7 Brochure",
    "description": "Online & offline training available. Master AMD Xilinx Artix-7 architecture, synthesizable Verilog, Vivado ML design flow, XDC timing constraints, and Vivado ILA.",
    "topics": [
      "FPGA/CPLD Architecture: 7-Series CLB, LUT6, BRAM & DSP48",
      "Digital Design Fundamentals & Synthesizable Verilog HDL",
      "Vivado Tool Flow: Synthesis, Implementation & Bitstream",
      "In-System Real-Time Debugging with Vivado ILA Logic Analyzer"
    ],
    "prerequisites": "Verilog HDL and digital circuit foundations.",
    "modules": [
      {
        "title": "Module 1: FPGA/CPLD Architecture (Artix-7 Based)",
        "topics": [
          "Configurable Logic Blocks (CLBs), 6-input LUTs, and carry chains",
          "Block RAM (36Kb BRAM) configurations and dual-port FIFO modes",
          "DSP48E1 slices for high-speed multiply-accumulate operations"
        ]
      },
      {
        "title": "Module 2: Digital Design Fundamentals & RTL Coding",
        "topics": [
          "Verilog HDL and RTL design basics for FPGA synthesis",
          "Synchronous reset strategies and metastability filters",
          "Finite State Machine (FSM) architecture and state encoding"
        ]
      },
      {
        "title": "Module 3: Vivado ML Tool Flow & Timing Closure",
        "topics": [
          "Vivado project and Tcl non-project execution modes",
          "Physical constraints (XDC), clock definitions (create_clock), and I/O delays",
          "Timing slack analysis (setup/hold) and resource utilization reports"
        ]
      },
      {
        "title": "Module 4: Hardware Prototyping & Vivado ILA Debugging",
        "topics": [
          "Instantiating Integrated Logic Analyzer (ILA) cores in Vivado",
          "Capturing in-system signal waves during live hardware execution",
          "Real-world FPGA design projects on Artix-7 development boards"
        ]
      }
    ]
  },
  {
    "id": "nano-fpga",
    "category": "fpga",
    "categoryLabel": "FPGA",
    "icon": "minimize-2",
    "title": "Nano FPGA",
    "subtitle": "Compact Low-Power FPGA Prototyping",
    "duration": "6 Weeks",
    "level": "Specialized",
    "price": "20,000/-",
    "priceNum": 20000,
    "brochure": null,
    "description": "Compact, power-efficient programmable logic. Master miniature FPGA architectures, lightweight toolchains, hardware design constraints, and low-latency serial interfacing.",
    "topics": [
      "Miniature & Ultra-Low Power FPGA Architectures",
      "RTL Synthesis & Resource Constrained Logic Mapping",
      "High-Speed I/O Interfacing with Minimal Pin Count",
      "Hands-On Bring-up of Nano Development Hardware"
    ],
    "prerequisites": "Basic knowledge of digital logic and Verilog hardware description.",
    "modules": [
      {
        "title": "Module 1: Architecture of Nano Programmable Logic",
        "topics": [
          "Ultra-low power fabric architecture and compact packaging",
          "Look-up table budgeting and distributed registers",
          "Clock generation in compact silicon layouts"
        ]
      },
      {
        "title": "Module 2: Logic Design & Synthesizable Verilog",
        "topics": [
          "Writing clean, resource-thrifty Verilog modules",
          "State machine design optimized for minimal logic cell footprint",
          "Synchronous serial interfaces: SPI, I2C, and UART"
        ]
      },
      {
        "title": "Module 3: Toolchain Compilation & Bitstream Flashing",
        "topics": [
          "Open and lightweight toolchain synthesis flows",
          "Floorplanning pin constraints for high-density packages",
          "Direct flashing via USB-to-JTAG/SPI programming adapters"
        ]
      },
      {
        "title": "Module 4: Real-Time Hardware Project & Sensor Integration",
        "topics": [
          "Interfacing high-speed digital sensors to the Nano FPGA",
          "Implementing hardware hardware PWM and timing counters",
          "Live hardware validation and signal measurement"
        ]
      }
    ]
  },
  {
    "id": "scripting-vlsi",
    "category": "scripting",
    "categoryLabel": "Scripting Language",
    "icon": "terminal",
    "title": "Scripting Language",
    "subtitle": "TCL, Python & Shell for VLSI Automation",
    "duration": "6 Weeks",
    "level": "Productivity Track",
    "price": "20,000/-",
    "priceNum": 20000,
    "brochure": null,
    "description": "Automate chip design and verification flows. Master industry standard scripting languages essential for semiconductor and EDA engineering pipelines.",
    "topics": [
      "TCL Scripting for EDA Tools (Questa, Vivado, Synopsys)",
      "Python Automation for Test Vector Generation & Regressions",
      "Linux Shell Scripting & Command Line Automation",
      "Log File Parsing, Error Catching & Summary Reporting"
    ],
    "prerequisites": "Basic computer literacy and interest in automation.",
    "modules": [
      {
        "title": "Module 1: TCL Automation for Simulation Tools",
        "topics": [
          "TCL syntax, variables, lists, and control structures",
          "Driving QuestaSim / ModelSim / Vivado using TCL batch scripts",
          "Automating compilation, elaboration, and do-file execution"
        ]
      },
      {
        "title": "Module 2: Python Scripting for Verification Engineers",
        "topics": [
          "Python file I/O, regex matching, and string formatting",
          "Generating constrained-random test vectors and stimulus files",
          "Building regression seed managers and test runners"
        ]
      },
      {
        "title": "Module 3: Linux Shell Pipelines & Cron Jobs",
        "topics": [
          "Bash scripting: environment variables, loops, and exit codes",
          "Grep, sed, and awk text processing for log extraction",
          "Automating daily regression runs with cron schedulers"
        ]
      },
      {
        "title": "Module 4: Automated Regression Flow & Report Generation",
        "topics": [
          "Parsing simulation log files for UVM_ERROR and UVM_FATAL markers",
          "Generating automated HTML/Markdown test summary dashboards",
          "Packaging regression artifacts for verification review meetings"
        ]
      }
    ]
  },
  {
    "id": "cpp-hardware",
    "category": "cpp",
    "categoryLabel": "C / C++",
    "icon": "code",
    "title": "C / C++",
    "subtitle": "C / C++ for Hardware & Embedded Systems",
    "duration": "8 Weeks",
    "level": "Systems Track",
    "price": "Inquire",
    "priceNum": 0,
    "brochure": null,
    "description": "Master foundational and object-oriented programming tailored for embedded systems, hardware modeling, and preparation for SystemVerilog OOP concepts.",
    "topics": [
      "C Pointers, Memory Management & Bitwise Hardware Operations",
      "Object-Oriented Programming (OOP) in C++: Classes & Inheritance",
      "Memory Mapping, Hardware Registers & Volatile Qualifiers",
      "Data Structures & Algorithms for Hardware Modeling"
    ],
    "prerequisites": "Curiosity for systems programming. No prior coding experience required.",
    "modules": [
      {
        "title": "Module 1: C Programming & Bitwise Manipulation",
        "topics": [
          "Data types, control flow, functions, and scopes",
          "Bitwise operators (&, |, ^, ~, <<, >>) for hardware mask manipulation",
          "Setting, clearing, and toggling specific peripheral register bits"
        ]
      },
      {
        "title": "Module 2: Pointers, Dynamic Memory & Structs",
        "topics": [
          "Pointer arithmetic, dereferencing, and pointer-to-pointer",
          "Dynamic memory allocation with malloc/free and memory leak prevention",
          "Structures, unions, and bitfields for hardware register maps"
        ]
      },
      {
        "title": "Module 3: C++ Object-Oriented Fundamentals",
        "topics": [
          "Classes, objects, constructors, destructors, and encapsulation",
          "Single, multiple, and hierarchical inheritance",
          "Polymorphism, virtual functions, and abstract base classes"
        ]
      },
      {
        "title": "Module 4: Hardware Interfacing & Performance Optimization",
        "topics": [
          "Volatile keyword, memory barriers, and bare-metal pointer casting",
          "Implementing ring buffers and circular queues for UART FIFOs",
          "Preparing for SystemVerilog OOP class architectures"
        ]
      }
    ]
  },
  {
    "id": "fee-based-internship",
    "category": "internship",
    "categoryLabel": "Internship",
    "icon": "briefcase",
    "title": "Fee-Based Industry Internship",
    "subtitle": "3 to 6 months, real-world industry internship",
    "duration": "3 - 6 Months",
    "level": "Industry Level",
    "price": "25,000/-",
    "priceNum": 25000,
    "brochure": "images/RTL1-1086x1536.png",
    "brochureTitle": "Fee Based Internship Program Syllabus",
    "description": "Comprehensive tape-out oriented internship program designed for students and fresh graduates. Work on production-grade RTL design, UVM verification environments, and real semiconductor IP with industry mentor evaluations and placement assistance.",
    "topics": [
      "Industry Mentor-Led RTL Microarchitecture & Verification Projects",
      "SystemVerilog / UVM Constrained-Random Testbench Design",
      "Real Silicon Bus Protocol Implementation (AXI, APB, SPI)",
      "Verified Tape-Out Signoff & Professional Certificate of Completion"
    ],
    "prerequisites": "Basic knowledge of Digital Electronics and Verilog HDL.",
    "modules": [
      {
        "title": "Phase 1: Advanced RTL Design & Coding Standards",
        "topics": [
          "Synthesizable RTL coding conventions and FSM microarchitectures",
          "Clock domain crossing (CDC) techniques and reset strategies",
          "Static timing analysis (STA) setup/hold constraints in EDA environments"
        ]
      },
      {
        "title": "Phase 2: Comprehensive Testbench & Verification Workflow",
        "topics": [
          "Constrained-random test vector generation and assertion checking",
          "Universal Verification Methodology (UVM) layered architecture",
          "Functional coverage closure metrics and regression debugging"
        ]
      },
      {
        "title": "Phase 3: Live Capstone Project Execution",
        "topics": [
          "Multi-master bus arbiter or DMA controller design & verification",
          "End-to-end linting, simulation signoff, and synthesis reporting",
          "Weekly sprint code reviews with senior semiconductor engineers"
        ]
      },
      {
        "title": "Phase 4: Interview Preparation & Placement Mentorship",
        "topics": [
          "Technical mock interviews covering tier-1 semiconductor MNC questions",
          "Resume & portfolio optimization showcasing GitHub tape-out testbenches",
          "Direct placement referrals to partner semiconductor design houses"
        ]
      }
    ]
  }
];
