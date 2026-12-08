package com.example.student_api_demo.service;

import com.example.student_api_demo.dto.StudentRequest;
import com.example.student_api_demo.dto.StudentResponse;
import com.example.student_api_demo.entity.Student;
import com.example.student_api_demo.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;

    private StudentResponse toResponse(Student student) {
        return new StudentResponse(
                student.getId(),
                student.getStudentCode(),
                student.getFullName(),
                student.getEmail(),
                student.getDateOfBirth(),
                student.getClassName()
        );
    }

    private void mapRequestToEntity(StudentRequest request, Student student) {
        student.setStudentCode(request.getStudentCode());
        student.setFullName(request.getFullName());
        student.setEmail(request.getEmail());
        student.setDateOfBirth(request.getDateOfBirth());
        student.setClassName(request.getClassName());
    }

    public List<StudentResponse> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public StudentResponse getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy sinh viên với ID: " + id));
        return toResponse(student);
    }

    public StudentResponse createStudent(StudentRequest request) {
        if (studentRepository.existsByStudentCode(request.getStudentCode())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mã sinh viên '" + request.getStudentCode() + "' đã tồn tại!");
        }

        Student student = new Student();
        mapRequestToEntity(request, student);

        return toResponse(studentRepository.save(student));
    }

    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy sinh viên với ID: " + id));

        if (!existing.getStudentCode().equals(request.getStudentCode())
                && studentRepository.existsByStudentCode(request.getStudentCode())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mã sinh viên '" + request.getStudentCode() + "' đã tồn tại!");
        }

        mapRequestToEntity(request, existing);

        return toResponse(studentRepository.save(existing));
    }

    public void deleteStudent(Long id) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy sinh viên với ID: " + id));
        studentRepository.delete(existing);
    }
}