cmake_minimum_required(VERSION 3.20)
project(sketch_cafe LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 23)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(cafe src/main.cpp)
target_include_directories(cafe PRIVATE src)

add_executable(bench src/bench.cpp)
target_include_directories(bench PRIVATE src)
find_package(Threads REQUIRED)
target_link_libraries(bench PRIVATE Threads::Threads)

if (WIN32)
  target_link_libraries(cafe PRIVATE ws2_32)
endif()
